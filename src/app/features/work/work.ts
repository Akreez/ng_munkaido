import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-work',
  imports: [ReactiveFormsModule],
  templateUrl: './work.html',
  styleUrl: './work.css',
})
export class Work {
  private readonly builder = inject(FormBuilder);
  workForm: any;
  
  today = new Date().toISOString().split('T')[0];

  ngOnInit(){
    this.workForm = this.builder.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      date: ['', [Validators.required, (control: any)=>{
        const selected = new Date(control.value);
        selected.setHours(0,0,0,0);
        const now = new Date(); 
        now.setHours(0,0,0,0);

        return control.value && selected > now ? { futureDate: true } : null;
      }, 
      ]],
      hoursWorked: ['', [Validators.required, Validators.min(0.5), Validators.max(12)]],
      description: ['', [Validators.required, Validators.maxLength(30)]], 
    })
  }
}
