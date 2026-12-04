/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import type { Components } from 'litha-coffee-brew/components';

import { defineCustomElement as defineLithaCoffeeLoader } from 'litha-coffee-brew/components/litha-coffee-loader.js';
import { defineCustomElement as defineLithaCoffeeModal } from 'litha-coffee-brew/components/litha-coffee-modal.js';
@ProxyCmp({
  defineCustomElementFn: defineLithaCoffeeLoader,
  inputs: ['indeterminate', 'label', 'motion', 'phase', 'progress', 'size']
})
@Component({
  selector: 'litha-coffee-loader',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['indeterminate', 'label', 'motion', 'phase', 'progress', 'size'],
})
export class LithaCoffeeLoader {
  protected el: HTMLLithaCoffeeLoaderElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface LithaCoffeeLoader extends Components.LithaCoffeeLoader {}


@ProxyCmp({
  defineCustomElementFn: defineLithaCoffeeModal,
  inputs: ['actionLabel', 'autoClose', 'closeLabel', 'heading', 'indeterminate', 'message', 'motion', 'open', 'phase', 'progress', 'variant'],
  methods: ['start', 'setProgress', 'finish', 'stop', 'brew']
})
@Component({
  selector: 'litha-coffee-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['actionLabel', 'autoClose', 'closeLabel', 'heading', 'indeterminate', 'message', 'motion', 'open', 'phase', 'progress', 'variant'],
  outputs: ['lithaOpen', 'lithaReady', 'lithaClose'],
})
export class LithaCoffeeModal {
  protected el: HTMLLithaCoffeeModalElement;
  @Output() lithaOpen = new EventEmitter<LithaCoffeeModalCustomEvent<void>>();
  @Output() lithaReady = new EventEmitter<LithaCoffeeModalCustomEvent<void>>();
  @Output() lithaClose = new EventEmitter<LithaCoffeeModalCustomEvent<ILithaCoffeeModalCoffeeModalCloseDetail>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { LithaCoffeeModalCustomEvent } from 'litha-coffee-brew/components';
import type { CoffeeModalCloseDetail as ILithaCoffeeModalCoffeeModalCloseDetail } from 'litha-coffee-brew/components';

export declare interface LithaCoffeeModal extends Components.LithaCoffeeModal {
  /**
   * Émis quand la fenêtre s'ouvre.
   */
  lithaOpen: EventEmitter<LithaCoffeeModalCustomEvent<void>>;
  /**
   * Émis quand `phase` passe à `ready`.
   */
  lithaReady: EventEmitter<LithaCoffeeModalCustomEvent<void>>;
  /**
   * Émis quand la fenêtre se ferme d'elle-même : l'utilisateur l'a fermée
(bouton de fermeture, bouton d'action ou Échap) ou `autoClose` est
écoulé. La fermer depuis le code (`open = false` ou `stop()`) n'émet
rien.
   */
  lithaClose: EventEmitter<LithaCoffeeModalCustomEvent<ILithaCoffeeModalCoffeeModalCloseDetail>>;
}


