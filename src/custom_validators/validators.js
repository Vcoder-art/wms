export class CustomValidators {
  static isPan(input) {
    let regExpe =
      /^([A-Z]){3}(C|P|H|F|A|T|B|L|J|G){1}([A-Z]){1}([0-9]){4}([A-Z]){1}?$/;

    if (!regExpe.test(input)) {
      return false;
    }
    return true;
  }

  static isEmail(value) {
    if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(value)) {
      return true;
    } else {
      return false;
    }
  }

  static isMobileNo(value) {
    const expr = /^(0|91)?[6-9][0-9]{9}$/;
    return expr.test(value);
  }
}
