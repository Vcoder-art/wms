import { CustomValidators } from "../../custom_validators/validators";

export class Validators {
  valid = true;
  errorMessage = null;
  #applicant;
  #pan;

  constructor(applicant, pan) {
    this.#applicant = applicant;
    this.#pan = pan;
  }

  isDoneToSubmit = () => {
    if (this.#applicant || this.#pan) {
      if (this.#pan) {
        if (!CustomValidators.isPan(this.#pan)) {
          this.errorMessage = "Pan is Invalid!";
          this.valid = false;
          return;
        }
      }
    } else {
      this.errorMessage = "Enter Name Or Pan!";
      this.valid = false;
    }
  };

  isDoneToMerging() {
    
  }
}
