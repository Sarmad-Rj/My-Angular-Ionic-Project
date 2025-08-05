import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask7PipesPage } from './ts-task7-pipes.page';

describe('TsTask7PipesPage', () => {
  let component: TsTask7PipesPage;
  let fixture: ComponentFixture<TsTask7PipesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask7PipesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
