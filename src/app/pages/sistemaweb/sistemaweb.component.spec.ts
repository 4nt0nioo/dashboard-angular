import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SistemawebComponent } from './sistemaweb.component';

describe('SistemawebComponent', () => {
  let component: SistemawebComponent;
  let fixture: ComponentFixture<SistemawebComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SistemawebComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SistemawebComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
