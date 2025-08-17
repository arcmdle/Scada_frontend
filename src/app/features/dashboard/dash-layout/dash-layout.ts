import { Component } from '@angular/core';
import { GraphView } from '../components/graph-view/graph-view';
import { OptList } from '../components/opt-list/opt-list';
import { PreviewPanel } from '../components/preview-panel/preview-panel';

@Component({
  selector: 'app-dash-layout',
  imports: [OptList,GraphView,PreviewPanel],
  templateUrl: './dash-layout.html',
  styleUrl: './dash-layout.css'
})
export class DashLayout {

}
