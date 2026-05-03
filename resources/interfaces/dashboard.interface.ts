export interface FieldDashboard {
  titleLocator: string;
  inputLocator: string;
}

export interface AddFieldDashboard extends FieldDashboard {
  buttonAddLocator: string;
}

export interface EditFieldDashboard extends FieldDashboard {
  buttonEditLocator: string;
}

export interface DataDashboard {
  dataInput: string;
}
