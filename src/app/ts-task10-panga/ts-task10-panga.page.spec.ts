import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TsTask10PangaPage } from './ts-task10-panga.page';

describe('TsTask10PangaPage', () => {
  let component: TsTask10PangaPage;
  let fixture: ComponentFixture<TsTask10PangaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TsTask10PangaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
