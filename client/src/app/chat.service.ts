import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, map } from "rxjs";

type ChatResponse = {
  reply: string;
};

@Injectable({
  providedIn: "root"
})
export class ChatService {
  private readonly apiUrl = "http://localhost:3000/api/chat";

  constructor(private readonly http: HttpClient) {}

  sendMessage(message: string): Observable<string> {
    return this.http.post<ChatResponse>(this.apiUrl, { message }).pipe(map((res) => res.reply));
  }
}
