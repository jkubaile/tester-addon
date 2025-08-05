import Service from '@ember/service';
import { service } from '@ember/service';

export default class FoobarService extends Service {

  @service store;

  get hello() {
    this.store.find();
    return "Hello addon world";
  }

}
