import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Topic } from '../../models/topic.model';


@Component({
  selector: 'app-topic-chip',
  imports: [RouterLink],
  templateUrl: './topic-chip.html',
  styleUrl: './topic-chip.css',
})
export class TopicChip {
  topic = input.required<Topic>();
}
