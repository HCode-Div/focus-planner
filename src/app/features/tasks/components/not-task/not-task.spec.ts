import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotTask } from './not-task';

describe('NotTask', () => {
  let component: NotTask;
  let fixture: ComponentFixture<NotTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotTask],
    }).compileComponents();

    fixture = TestBed.createComponent(NotTask);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
