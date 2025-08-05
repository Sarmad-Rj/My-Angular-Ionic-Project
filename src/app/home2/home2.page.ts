import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ActionSheetController } from '@ionic/angular';
import { PickerController } from '@ionic/angular';
import { IonAccordionGroup } from '@ionic/angular';
import { IonContent } from '@ionic/angular';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import type { IonInput } from '@ionic/angular';
import { MaskitoOptions, MaskitoElementPredicateAsync } from '@maskito/core';
import { MenuController } from '@ionic/angular';
import { IonModal } from '@ionic/angular';
import { OverlayEventDetail } from '@ionic/core/components';
import { CheckboxCustomEvent } from '@ionic/angular';
import { AnimationController } from '@ionic/angular';
import { LoginPage } from '../login/login.page';
import { AlertService } from '../service/alert.service';
import { RangeCustomEvent } from '@ionic/angular';
import { ItemReorderEventDetail } from '@ionic/angular';

@Component({
  selector: 'app-home2',
  templateUrl: './home2.page.html',
  styleUrls: ['./home2.page.scss'],
})
export class Home2Page implements OnInit {
  constructor(
    private actionSheetCtrl: ActionSheetController,
    private pickerCtrl: PickerController,
    private menuCtrl: MenuController,
    private animationCtrl: AnimationController,
    public alertService: AlertService
  ) {
    this.items = [];
    setInterval(() => {
      this.buffer += 0.06;
      this.progress += 0.06;

      // Reset the progress bar when it reaches 100%
      // to continuously show the demo
      if (this.progress > 1) {
        setTimeout(() => {
          this.buffer = 0.06;
          this.progress = 0;
        }, 1000);
      }
    }, 1000);
  }
  ngOnInit() {
    this.generateItems();
    this.presentingElement = document.querySelector('.ion-page');
  }
  // ========================= Action Sheet ========================= //
  public result: any;
  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Example header',
      subHeader: 'Example subheader',
      cssClass: 'actionCss',
      mode: 'ios',
      buttons: [
        {
          text: 'Delete',
          role: 'destructive',
          data: {
            action: 'delete',
          },
        },
        {
          text: 'Share',
          data: {
            action: 'share',
          },
        },
        {
          text: 'Cancel',
          role: 'cancel',
          data: {
            action: 'cancel',
          },
        },
      ],
    });

    await actionSheet.present();

    const result = await actionSheet.onDidDismiss();
    this.result = JSON.stringify(result, null, 2);
  }
  // ========================== ion-picker ========================== //
  async openPicker() {
    const picker = await this.pickerCtrl.create({
      mode: 'ios',
      columns: [
        {
          name: 'languages',
          options: [
            {
              text: 'JavaScript',
              value: 'javascript',
            },
            {
              text: 'TypeScript',
              value: 'typescript',
            },
            {
              text: 'Rust',
              value: 'rust',
            },
            {
              text: 'C#',
              value: 'c#',
            },
          ],
        },
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Confirm',
          handler: (value) => {
            window.alert(`You selected: ${value.languages.value}`);
          },
        },
      ],
    });

    await picker.present();
  }
  // =========================== Accordion ========================== //
  @ViewChild('accordionGroup', { static: false })
  accordionGroup!: IonAccordionGroup;
  toggleAccordion = () => {
    const nativeEl = this.accordionGroup;
    if (nativeEl.value === 'second') {
      nativeEl.value = undefined;
    } else {
      nativeEl.value = 'second';
    }
  };
  // ======== Accordion-1 ======== //
  @ViewChild('listenerOut', { static: true }) listenerOut!: ElementRef;
  private values: string[] = ['first', 'second', 'third'];

  accordionGroupChange = (ev: any) => {
    const nativeEl = this.listenerOut.nativeElement;
    if (!nativeEl) {
      return;
    }

    const collapsedItems = this.values.filter(
      (value) => value !== ev.detail.value
    );
    const selectedValue = ev.detail.value;

    nativeEl.innerText = `
      Expanded: ${selectedValue === undefined ? 'None' : ev.detail.value}
      Collapsed: ${collapsedItems.join(', ')}
    `;
  };
  // ========================== Breadcrumbs ========================= //
  maxBreadcrumbs = 3;
  expandBreadcrumbs() {
    this.maxBreadcrumbs = 0;
  }
  // ======== Breadcrumbs-1 ======== //
  @ViewChild('popover') popover: any;
  isOpen = false;
  collapsedBreadcrumbs: HTMLIonBreadcrumbElement[] = [];
  async presentPopover(e: Event) {
    this.collapsedBreadcrumbs = (e as CustomEvent).detail.collapsedBreadcrumbs;
    this.popover.event = e;
    this.isOpen = true;
  }
  // ========================== ion-content ========================== //
  @ViewChild(IonContent) content!: IonContent;
  scrollToBottom() {
    this.content.scrollToBottom(500);
  }
  scrollToTop() {
    this.content.scrollToTop(500);
  }
  // ===================== ion-infinite-scroll ======================= //
  items = [];
  private generateItems() {
    const count = this.items.length + 1;
    for (let i = 0; i < 50; i++) {
      // this.items.push(`Item ${count + i}`);
    }
  }
  onIonInfinite(ev: any) {
    this.generateItems();
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 500);
  }
  // =========================== ion-input =========================== //
  customCounterFormatter(inputLength: number, maxLength: number) {
    return `${maxLength - inputLength} characters remaining`;
  }
  // ======== Ion-input-1 ======== //
  inputModel = '';
  @ViewChild('ionInputEl', { static: true }) ionInputEl!: IonInput;
  onInput(ev: any) {
    const value = ev.target!.value;

    // Removes non alphanumeric characters
    const filteredValue = value.replace(/[^a-zA-Z]+/g, ''); // a-z mean all lowercase can be use , A-Z all uppercase can be use, if I'll add 0-9 mean i will be able to use numbers either in input

    /**
     * Update both the state variable and
     * the component to keep them in sync.
     */
    this.ionInputEl.value = this.inputModel = filteredValue;
  }
  // ======== Ion-input-2 ======== //
  readonly phoneMask: MaskitoOptions = {
    mask: [
      '+',
      '9',
      '2',
      // I can use it either
      // /\d/,
      // /\d/,
      ' ',
      '(',
      /\d/,
      /\d/,
      /\d/,
      ')',
      ' ',
      /\d/,
      /\d/,
      /\d/,
      '-',
      /\d/,
      /\d/,
      /\d/,
      /\d/,
    ],
  };
  readonly cardMask: MaskitoOptions = {
    mask: [
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(4).fill(/\d/),
      ' ',
      ...Array(3).fill(/\d/),
    ],
  };
  readonly maskPredicate: MaskitoElementPredicateAsync = async (el) =>
    (el as HTMLIonInputElement).getInputElement();
  // =========================== ion-Menu ============================ //
  openFirstMenu() {
    this.menuCtrl.open('first-menu');
  }
  openSecondMenu() {
    this.menuCtrl.open('second-menu');
  }
  openEndMenu() {
    this.menuCtrl.open('end');
  }
  // =========================== ion-Modal =========================== //
  @ViewChild(IonModal) modal!: IonModal;
  message = 'Ahm Ahm';
  public name: any;
  cancel() {
    this.modal.dismiss(null, 'cancel');
  }
  confirm() {
    this.modal.dismiss(this.name, 'confirm');
  }
  onWillDismiss(event: Event) {
    const ev = event as CustomEvent<OverlayEventDetail<string>>;
    if (ev.detail.role === 'confirm') {
      this.message = `Hello, ${ev.detail.data}!`;
    }
  }
  // ======== Ion-Modal-2 ======== //
  canDismiss = false;
  presentingElement: any;
  onTermsChanged(event: Event) {
    const ev = event as CheckboxCustomEvent;
    this.canDismiss = ev.detail.checked;
  }
  // ======== Ion-Modal-3 ======== //
  async canDismiss1(data?: any, role?: string) {
    return role !== 'gesture';
  }
  // ======== Ion-Modal-4 ======== //
  enterAnimation = (baseEl: HTMLElement) => {
    const root = baseEl.shadowRoot;

    const backdropAnimation = this.animationCtrl
      .create()
      .addElement(root!.querySelector('ion-backdrop')!)
      .fromTo('opacity', '0.01', 'var(--backdrop-opacity)');

    const wrapperAnimation = this.animationCtrl
      .create()
      .addElement(root!.querySelector('.modal-wrapper')!)
      .keyframes([
        { offset: 0, opacity: '0', transform: 'scale(0)' },
        { offset: 1, opacity: '0.99', transform: 'scale(1)' },
      ]);

    return this.animationCtrl
      .create()
      .addElement(baseEl)
      .easing('ease-out')
      .duration(500)
      .addAnimation([backdropAnimation, wrapperAnimation]);
  };
  leaveAnimation = (baseEl: HTMLElement) => {
    return this.enterAnimation(baseEl).direction('reverse');
  };
  // ============================ ion-Nav ============================ //
  login = LoginPage;
  // component = LoginPage;
  public warn = {
    header: 'How to use Ion-Nav?',
    message: `<h5>
    For use ion-nav fist call <br />
    &lt;ion-nav [root]="component_Name(home2)" &gt;&lt;/ion-nav&gt; <br />
    on the first or blank page. and call this component_Name in ts and
    import the page. Like: <br />
    component_Name(home2) = page_Name(Home2Page) <br />
    and it'll import the page. </h5> After doing that delete the attribute showWarn() from this button HTML.`,
    css: 'warn',
  };
  showWarn() {
    // this.alertService.presentAlert();
    this.alertService.presentCustomAlert(this.warn);
  }
  // ======================== ion-progress-bar ======================= //
  public progress = 0;
  public buffer = 0.06;
  // =========================== ion-range =========================== //
  pinFormatter(value: number) {
    return `${value}%`;
  }
  onIonChange(ev: Event) {
    console.log(
      'ionChange emitted value:',
      (ev as RangeCustomEvent).detail.value
    );
  }
  // ======================= ion-skeleton-text ======================= //
  public loaded = false;
  // =========================== ion-radio =========================== //
  foods = [
    {
      id: 1,
      name: 'Apples',
      type: 'fruit',
    },
    {
      id: 2,
      name: 'Carrots',
      type: 'vegetable',
    },
    {
      id: 3,
      name: 'Cupcakes',
      type: 'dessert',
    },
  ];
  compareWith(o1: any, o2: any) {
    return o1.id === o2.id;
  }
  handleChange(ev: any) {
    console.log('Current value:', JSON.stringify(ev.target.value));
  }
  trackItems(index: number, item: any) {
    return item.id;
  }
  // =========================== ion-refresh =========================== //
  handleRefresh(event: any) {
    setTimeout(() => {
      // Any calls to load data go here
      event.target.complete();
    }, 2000);
  }
  // =========================== ion-reorder =========================== //
  public isDisabled = true;
  handleReorder(ev: CustomEvent<ItemReorderEventDetail>) {
    // The `from` and `to` properties contain the index of the item
    // when the drag started and ended, respectively
    console.log('Dragged from index', ev.detail.from, 'to', ev.detail.to);

    // Finish the reorder and position the item in the DOM based on
    // where the gesture ended. This method can also be called directly
    // by the reorder group
    ev.detail.complete();
  }
  toggleReorder() {
    this.isDisabled = !this.isDisabled;
  }
  // =========================== Search-Bar =========================== //
  public data = [
    'Ahmad 1: Number "..." , Address "..." ',
    'Ahmad 2: Number "..." , Address "..." ',
    'Ahmad 3: Number "..." , Address "..." ',
    'Ahmad 4: Number "..." , Address "..." ',
    'Ahmad 5: Number "..." , Address "..." ',
    'Ahmad 6: Number "..." , Address "..." ',
    'Ahmad 7: Number "..." , Address "..." ',
    'Ahmad 8: Number "..." , Address "..." ',
    'Ahmad 9: Number "..." , Address "..." ',
    'Ahmad 10: Number "..." , Address "..." ',
  ];
  public results = [...this.data];
  handleInput(event: any) {
    const query = event.target.value.toLowerCase();
    this.results = this.data.filter((d) => d.toLowerCase().indexOf(query) > -1);
  }
  //================================ component ==============================//
}
