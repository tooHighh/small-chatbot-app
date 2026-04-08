import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { HttpClientModule } from "@angular/common/http";
import { HttpErrorResponse } from "@angular/common/http";
import { ChatService } from "./chat.service";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: "./app.component.html"
})
export class AppComponent {
  input = "";
  messages: { role: "user" | "assistant"; text: string }[] = [];
  loading = false;

  constructor(private readonly chatService: ChatService) {}

  send(): void {
    const text = this.input.trim();
    if (!text || this.loading) {
      return;
    }

    this.messages.push({ role: "user", text });
    this.input = "";
    this.loading = true;

    this.chatService.sendMessage(text).subscribe({
      next: (reply) => {
        this.messages.push({ role: "assistant", text: reply });
        this.loading = false;
      },
      error: (err: HttpErrorResponse) => {
        const message =
          typeof err.error?.error === "string" ? err.error.error : err.message || "Request failed";
        this.messages.push({ role: "assistant", text: message });
        this.loading = false;
      }
    });
  }
}
