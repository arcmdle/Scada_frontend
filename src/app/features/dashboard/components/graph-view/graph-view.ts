import { Component, inject } from '@angular/core';
import { TankLevel } from '../../../../shared/services/tank-level';
import { LineGraph } from '../line-graph/line-graph';

@Component({
  selector: 'app-graph-view',
  imports: [LineGraph],
  templateUrl: './graph-view.html',
  styleUrl: './graph-view.css'
})
export class GraphView {
 readonly tankService = inject(TankLevel);




}
