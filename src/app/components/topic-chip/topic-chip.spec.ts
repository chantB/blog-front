import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopicChip } from './topic-chip';

describe('TopicChip', () => {
  let component: TopicChip;
  let fixture: ComponentFixture<TopicChip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopicChip],
    }).compileComponents();

    fixture = TestBed.createComponent(TopicChip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
