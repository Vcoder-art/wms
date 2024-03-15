
export class CustomValidators {
  static isPan(input) {
     let regExpe =
       /^([A-Z]){3}(C|P|H|F|A|T|B|L|J|G){1}([A-Z]){1}([0-9]){4}([A-Z]){1}?$/;

     if (!regExpe.test(input)) {
       return false;
     }
     return true;
  }
}