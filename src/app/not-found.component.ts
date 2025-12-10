import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  template: `
    <div style="text-align: center; padding: 50px; color: white; background-color: #24282f; min-height: 100vh;">
      <h1 style="font-size: 6rem; margin: 0; color: #ff9800;">404</h1>
      <h2 style="font-size: 2rem;">¡Wubba Lubba Dub Dub!</h2>
      <p style="font-size: 1.2rem;">Parece que te perdiste en otra dimensión.</p>
      <a href="/" style="color: #55cc44; text-decoration: none; font-size: 1.5rem; border: 1px solid #55cc44; padding: 10px 20px; border-radius: 8px; display: inline-block; margin-top: 20px;">
        Volver a casa
      </a>
    </div>
  `
})
export class NotFoundComponent {}
