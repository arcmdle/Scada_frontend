import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TankLevel } from '../../../../shared/services/tank-level';

@Component({
  selector: 'app-opt-list',
  imports: [FormsModule],
  templateUrl: './opt-list.html',
  styleUrl: './opt-list.css'
})
export class OptList {


  readonly tankService = inject(TankLevel)

  get pumpStatus(){
    return this.tankService.deviceStatus()?.pumpStatus ? true: false;
  }
  
  get valveStatus(){
    return this.tankService.deviceStatus()?.valveStatus ?? false;
  }

  updateSetpoint(newVal:string){
    this.tankService.updateSetPoint(Number(newVal));
  }

}
