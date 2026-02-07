import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RefriTranspComponent } from './refri-transp.component';

describe('RefriTranspComponent', () => {
  let component: RefriTranspComponent;
  let fixture: ComponentFixture<RefriTranspComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RefriTranspComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RefriTranspComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
