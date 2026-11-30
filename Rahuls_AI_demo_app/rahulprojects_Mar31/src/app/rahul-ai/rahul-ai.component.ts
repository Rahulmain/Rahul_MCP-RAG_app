import { Component } from '@angular/core';
import { OllamaService } from '../ollama.service';
import * as XLSX from 'xlsx';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

@Component({
  selector: 'app-rahul-ai',
  templateUrl: './rahul-ai.component.html',
  styleUrls: ['./rahul-ai.component.css']
})
export class RahulAIComponent {
  userInput: string = '';
  excelDataDataString: string = '';
  messages: Message[] = [];
  isLoading: boolean = false;

  constructor(private ollama: OllamaService) {}

  // 1. Read and convert local Excel file when uploaded
  // 1. Read local CSV/Excel file and convert the first 50 rows into a JSON string
onFileChange(event: any) {
  const target: HTMLInputElement = event.target;
  if (!target.files || target.files.length !== 1) return;

  const reader: FileReader = new FileReader();
  reader.onload = (e: any) => {
    const csvData: string = e.target.result;

    // Split the CSV string into individual rows
    const rows = csvData.split(/\r\n|\n/).filter(row => row.trim().length > 0);

    // Keep only the header row + first 50 data rows
    const selectedRows = rows.slice(0, 51);
    this.excelDataDataString = selectedRows.join('\n');

    this.messages.push({
      sender: 'ai',
      text: `Successfully loaded CSV! Ask me any questions about this dataset.`
    });
  };

  // Read directly as text since it's a CSV file
  reader.readAsText(target.files[0]);
}


  // 2. Send prompt along with Excel context to Ollama
  sendPrompt() {
    if (!this.userInput.trim()) return;

    const userQuestion = this.userInput;
    this.messages.push({ sender: 'user', text: userQuestion });
    this.userInput = '';
    this.isLoading = true;

    // Build complete prompt with Excel data if available
    let fullPrompt = userQuestion;
    if (this.excelDataDataString) {
      fullPrompt = `Here is the CSV data from my uploaded Excel spreadsheet:\n\n${this.excelDataDataString}\n\nQuestion: ${userQuestion}`;
    }

    this.ollama.askLlama(fullPrompt).subscribe({
      next: (res) => {
        this.messages.push({ sender: 'ai', text: res.response });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error connecting to Ollama:', err);
        this.messages.push({
          sender: 'ai',
          text: 'Error: Make sure Ollama is running on localhost:11434'
        });
        this.isLoading = false;
      }
    });
  }
}


