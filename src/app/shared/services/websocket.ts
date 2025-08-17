import { Injectable } from '@angular/core';
import { RxStomp } from '@stomp/rx-stomp';
import { map, Observable } from 'rxjs';
import { DeviceStatus } from '../models/DeviceStatus';
import { SensorReading } from '../models/SensorReading';
import { UpdateSetpointResponse } from '../models/UpdateSetpointResponse';
import { rxStompConfig } from './rx-stomp.config';

@Injectable({
  providedIn: 'root'
})
export class Websocket {

  private rxStomp: RxStomp;

  constructor() {
    this.rxStomp = new RxStomp();
    this.rxStomp.configure(rxStompConfig);
    this.rxStomp.activate();
  }
  // Escuchar topics
  sensorData(): Observable<SensorReading>{
    return this.rxStomp.watch('/topic/sensor1').pipe(
      map(msg => JSON.parse(msg.body))
    );
  };
  setpointUpdate():Observable<UpdateSetpointResponse>{
    return this.rxStomp.watch('/topic/setpoint').pipe(
      map(msg => JSON.parse(msg.body))
    );
  };
  deviceStatusChanged():Observable<DeviceStatus>{
    return this.rxStomp.watch('/topic/devices').pipe(
      map(msg => JSON.parse(msg.body))
    )
  };

  //Enviar comandos


}
