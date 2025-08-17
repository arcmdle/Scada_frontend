import { Component, input } from '@angular/core';

@Component({
  selector: 'app-preview-panel-card',
  imports: [],
  templateUrl: './preview-panel-card.html',
  styleUrl: './preview-panel-card.css'
})
export class PreviewPanelCard { 

  icon=input<string>();
  message=input<string >();
  title=input<string>();
  value=input<number>();
  status=input<'success' | 'warning' | 'error' | 'primary'>();
  valveStatus : 'success' | 'primary'  = 'primary';
  valveMessage:string = 'Cerrada';
  pumpStatus:'success' | 'primary' = 'primary';
  pumpMessage:string = 'Inactiva';
 



  get statusClass(): string {
    const status = this.status() ?? 'primary';
    return {
      success: 'bg-green-500',
      warning: 'bg-yellow-500',
      error: 'bg-red-500',
      primary: 'bg-gray-500',
    }[status];
  }

  

 }
    

 
  

  


