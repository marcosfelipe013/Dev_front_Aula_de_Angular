import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './componets/header/header.component';
import { GaleriaComponent } from './componets/galeria/galeria.component'; 
import { MenuComponent } from './componets/menu/menu.component';
import { RodapeComponent } from './componets/rodape/rodape.component';
import { NoticiasComponent } from './componets/noticias/noticias.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, RouterOutlet, GaleriaComponent, MenuComponent,RodapeComponent, NoticiasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-app';
}
