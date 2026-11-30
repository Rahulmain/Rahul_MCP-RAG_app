import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RahulAIComponent } from './rahul-ai.component';

describe('RahulAIComponent', () => {
  let component: RahulAIComponent;
  let fixture: ComponentFixture<RahulAIComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RahulAIComponent]
    });
    fixture = TestBed.createComponent(RahulAIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
