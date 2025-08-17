import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { DeviceStatus } from '../models/DeviceStatus';
import { SetpointResponse } from '../models/SetpointResponse';
import { UpdateSetpointRequest } from '../models/UpdateSetpointRequest';
import { User } from './user';
import { Websocket } from './websocket';

export type TankPoint = { x: number; y: number };

@Injectable({
  providedIn: 'root'
})
export class TankLevel {

  private readonly http = inject(HttpClient);
  private readonly wsService = inject(Websocket);
  private readonly userService= inject(User);
  private readonly _data = signal<TankPoint[]>([]);
  private readonly _setPoint = signal<number>(0);
  private readonly _deviceStatus = signal<DeviceStatus | null>(null);
  private readonly BASE_URL = 'http://localhost:3000/api/v1/';

  readonly data = this._data.asReadonly();
  readonly setpoint = this._setPoint.asReadonly();
  readonly deviceStatus = this._deviceStatus.asReadonly();

  constructor() {
    this.fetchSetpoint();
    this.listenToSensorData();
    this.listenToSetPointUpdates();
    this.lisentToStatusChanged();
  }

  fetchSetpoint(){
    this.http.get<SetpointResponse>(`${this.BASE_URL}control/setpoint`,{withCredentials:true}).subscribe({
      next:(ResponseBody) => this._setPoint.set(ResponseBody.setpoint),
      error:(err) => console.error('Error al obtener el setpoint', err)
    });
  }

  listenToSensorData(){
    this.wsService.sensorData().subscribe(sensor => {
      if(!sensor) return;
      //console.log(sensor.levelCm); 
      const point: TankPoint = {
        x: new Date(sensor.timestamp).getTime(),
        y: sensor.levelCm
      };
      this._data.update(d => [...d, point]);
    });
  }
  readonly getCurrentLevel = computed(() => {
  const points = this._data();
  return points.length ? points[points.length - 1].y : 0;
});

  readonly getCurrentSetPoint = computed(() => {
    const currentSetPoint = this._setPoint();
    return currentSetPoint

  });

  
  updateSetPoint(newVal: number) {
    const body: UpdateSetpointRequest = {
      priorValue:this.getCurrentSetPoint(),
      newValue:newVal,
      timestamp: new Date().toISOString(),
      blame: this.userService.currentUser().fullName
    }

    this.http.post(`${this.BASE_URL}control/setpoint`, body, {withCredentials:true}).subscribe({
      next: () => {
        this._setPoint.set(newVal); 
        console.log(`Solicitud de cambio de setpoint por ${body.blame} enviada`);
      },
      error: (err) => console.error('Error al actualizar setpoint', err)
    });
  }
  
   listenToSetPointUpdates() {
    this.wsService.setpointUpdate().subscribe(() => {
      this.fetchSetpoint();
      console.log('Setpoint sincronizado por WebSocket');
    });
  }
  lisentToStatusChanged(){
    this.wsService.deviceStatusChanged().subscribe(status =>{
      if(!status) return;
      this._deviceStatus.set(status);
      //console.log(`Status actualizado: ${JSON.stringify(status)}`);

    });
  }
}
