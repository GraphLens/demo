import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { MessagesComponent } from './components/messages/messages.component';

@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        RouterLink,
        MessagesComponent
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
    protected readonly title = signal('Tour of Heroes');
}
