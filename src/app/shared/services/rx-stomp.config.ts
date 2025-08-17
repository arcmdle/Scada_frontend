import { RxStompConfig } from '@stomp/rx-stomp';
import SockJS from 'sockjs-client';

export const rxStompConfig: RxStompConfig = {
  // ❌ brokerURL no se usa con SockJS
  // ✅ Usamos webSocketFactory para crear la conexión SockJS
  webSocketFactory: () => new SockJS('http://localhost:3000/ws'),

  heartbeatIncoming: 0,
  heartbeatOutgoing: 20000,

  reconnectDelay: 5000,

   debug: (msg: string): void => {
    console.log('STOMP DEBUG:', msg);
  }, 
};
