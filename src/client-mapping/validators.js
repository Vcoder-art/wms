import { CustomValidators } from "../custom_validators/validators";

export class Validators {
  body = null;
  valid = true;
  errorMessage = null;

  constructor(body) {
    this.body = body;
  }

  validate = () => {
    if (this.body.name || this.body.pan) {
      if (this.body.pan) {
        if (!CustomValidators.isPan(this.body.pan)) {
          this.errorMessage = "Pan is Invalid!";
          this.valid = false;
          return;
        }
      }
    } 
    // else {
    //   this.errorMessage = "Enter Name Or Pan!";
    //   this.valid = false;
    //   return;
    // }

    if (!this.body.fromDate) {
      this.errorMessage = "Enter From Date!";
      this.valid = false;
      return;
    }

    if (!this.body.toDate) {
      this.errorMessage = "Enter To Date!";
      this.valid = false;
      return;
    }
  };
}
