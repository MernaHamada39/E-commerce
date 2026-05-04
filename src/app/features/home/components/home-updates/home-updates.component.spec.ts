import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeUpdatesComponent } from './home-updates.component';

describe('HomeUpdatesComponent', () => {
  let component: HomeUpdatesComponent;
  let fixture: ComponentFixture<HomeUpdatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeUpdatesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeUpdatesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
