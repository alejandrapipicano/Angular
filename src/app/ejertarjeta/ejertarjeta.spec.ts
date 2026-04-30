import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejertarjeta } from './ejertarjeta';

describe('Ejertarjeta', () => {
  let component: Ejertarjeta;
  let fixture: ComponentFixture<Ejertarjeta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejertarjeta],
    }).compileComponents();

    fixture = TestBed.createComponent(Ejertarjeta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
