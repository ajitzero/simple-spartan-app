import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HlmBadgeDirective } from '@spartan-ng/ui-badge-helm';
import { HlmButtonDirective } from '@spartan-ng/ui-button-helm';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, HlmButtonDirective, HlmBadgeDirective],
	templateUrl: './app.component.html',
	styleUrl: './app.component.css',
})
export class AppComponent {
	title = 'simple-spartan-app';
}
