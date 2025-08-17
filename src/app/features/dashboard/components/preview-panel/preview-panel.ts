import { Component, computed, inject } from '@angular/core';
import { TankLevel } from '../../../../shared/services/tank-level';
import { PreviewPanelCard } from '../preview-panel-card/preview-panel-card';

@Component({
  selector: 'app-preview-panel',
  imports: [PreviewPanelCard],
  templateUrl: './preview-panel.html',
  styleUrl: './preview-panel.css'
})
export class PreviewPanel {

  private readonly tankService = inject(TankLevel);
  readonly deviceStatus = this.tankService.deviceStatus;

  readonly pumpStatus = computed(() => 
    this.deviceStatus()?.pumpStatus ? 'success' : 'primary'
  );

  readonly pumpMessage = computed(() => 
    this.deviceStatus()?.pumpStatus
    ? '💧 Operando - Llenado en curso'
    : '⛔ Inactiva - Esperando orden'
  );
  readonly valveStatus = computed(() =>
    this.deviceStatus()?.valveStatus ? 'success':'primary'
  );
  readonly valveMessage = computed(()=>
    this.deviceStatus()?.valveStatus
    ? '✅ Abierta - Flujo activo'
    : '🚫 Cerrada - Sin paso'
  );
  
 
 
  


}
