import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RickMortyService } from './rick-morty.service';
import { Character } from './models';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./app.css']
})
export class HomeComponent implements OnInit {
  characters: Character[] = [];

  constructor(
    private service: RickMortyService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters(name: string = '') {
    this.service.getCharacters(name).subscribe({
      next: (data) => {
        this.characters = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.characters = [];
        this.cd.detectChanges();
      }
    });
  }

  search(event: any) {
    const term = event.target.value;
    this.loadCharacters(term);
  }

  downloadPdf() {
    const element = document.getElementById('pdf-content');
    if (element) {
      html2canvas(element, { useCORS: true, scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
        pdf.save('rick-morty-reporte.pdf');
      });
    }
  }
}
