import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilAireComponent } from './fil-aire.component';

describe('FilAireComponent', () => {
  let component: FilAireComponent;
  let fixture: ComponentFixture<FilAireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilAireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilAireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
