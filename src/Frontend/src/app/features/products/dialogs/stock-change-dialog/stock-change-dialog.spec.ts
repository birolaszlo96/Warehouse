import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockChangeDialog } from './stock-change-dialog';

describe('StockChangeDialog', () => {
  let component: StockChangeDialog;
  let fixture: ComponentFixture<StockChangeDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockChangeDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(StockChangeDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
