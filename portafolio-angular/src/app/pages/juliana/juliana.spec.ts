import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Juliana } from './juliana';

describe('Juliana', () => {
  let component: Juliana;
  let fixture: ComponentFixture<Juliana>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Juliana]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Juliana);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
