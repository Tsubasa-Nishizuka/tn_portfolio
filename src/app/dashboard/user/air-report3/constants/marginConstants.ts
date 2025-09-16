export const PAGE_MARGIN_OPTIONS = [
  { value: '0px', label: '0px' },
  { value: '5px', label: '5px' },
  { value: '10px', label: '10px' },
  { value: '15px', label: '15px' },
  { value: '20px', label: '20px' },
  { value: '25px', label: '25px' },
  { value: '30px', label: '30px' },
  { value: '35px', label: '35px' },
  { value: '40px', label: '40px' },
  { value: '45px', label: '45px' },
  { value: '50px', label: '50px' },
  { value: '55px', label: '55px' },
  { value: '60px', label: '60px' },
];

export interface PageMargins {
  top: string;
  bottom: string;
  left: string;
  right: string;
}

export const DEFAULT_PAGE_MARGINS: PageMargins = {
  top: '20px',
  bottom: '20px',
  left: '20px',
  right: '20px',
};
