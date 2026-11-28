import type { Locale } from "@/lib/locale";

// Data and rules for the small sample system on the Business OS page (see
// BusinessOsDemo). Everything here is made up. Names are first names only and
// there are no phone numbers, so nothing can point at a real person or company.
//
// Only show what the price list on that page offers: customers, invoices and
// quotations, stock, bookings, and a dashboard. No e-invoicing — that module is
// not available yet.

export type BusinessId = "shop" | "service" | "supplier";
export type TabId = "today" | "customers" | "bills" | "stock" | "bookings";
export type BillStatus = "quote" | "unpaid" | "overdue" | "paid";

/** A sale, an invoice, or a quotation that has not become an invoice yet. */
export interface Bill {
  id: string;
  customer: string;
  detail: string;
  amount: number;
  status: BillStatus;
  /** For quotations: what leaves the stock once it becomes an invoice. */
  stockId?: string;
  quantity?: number;
}

export interface StockItem {
  id: string;
  name: string;
  quantity: number;
  /** At this many or fewer, the item counts as running low. */
  lowAt: number;
  /** Set when the item can be sold one at a time over the counter. */
  price?: number;
}

export interface Booking {
  id: string;
  time: string;
  customer: string;
  job: string;
  amount: number;
  done: boolean;
}

export interface DemoState {
  business: BusinessId;
  collected: number;
  nextBillNo: number;
  bills: Bill[];
  stock: StockItem[];
  bookings: Booking[];
  /** One line about what the last tap changed. */
  message: string | null;
}

export interface DemoPreset {
  label: string;
  title: string;
  tabs: { id: TabId; label: string }[];
  billsHeading: string;
  billPrefix: string;
  stockUnit: string;
  hint: string;
  customers: { name: string; note: string }[];
  start: Omit<DemoState, "business" | "message">;
}

export type DemoAction =
  | { type: "reset"; business: BusinessId }
  | { type: "pay"; billId: string }
  | { type: "invoice"; billId: string }
  | { type: "sell"; stockId: string }
  | { type: "restock"; stockId: string }
  | { type: "finish"; bookingId: string };

export interface DemoAlert {
  tab: TabId;
  tone: "red" | "amber" | "blue";
  text: string;
}

export const BUSINESS_IDS: BusinessId[] = ["shop", "service", "supplier"];

const RESTOCK_BY = 20;

function demoPresets(locale: Locale): Record<BusinessId, DemoPreset> {
  const label = (en: string, ms: string) => locale === "ms" ? ms : en;
  return {
    shop: {
      label: label("Shop", "Kedai"),
      title: label("Your shop", "Kedai anda"),
      tabs: [
        { id: "today", label: label("Today", "Hari ni") },
        { id: "customers", label: label("Customers", "Customer") },
        { id: "bills", label: label("Sales", "Jualan") },
        { id: "stock", label: label("Stock", "Stok") },
      ],
      billsHeading: label("Sales", "Jualan"),
      billPrefix: "S-",
      stockUnit: label("left", "lagi"),
      hint: label("Open Stock and sell one cat food. Then go back to Today.", "Buka Stok dan jual satu pek makanan kucing. Lepas tu tengok Hari ni."),
      customers: [
        { name: "Farid", note: label("Regular · 14 visits", "Customer tetap · 14 kali datang") },
        { name: "Aina", note: label("Regular · 9 visits", "Customer tetap · 9 kali datang") },
        { name: "Mr Tan", note: label("New this month", "Baru bulan ni") },
        { name: "Kumar", note: label("Regular · 6 visits", "Customer tetap · 6 kali datang") },
      ],
      start: {
        collected: 1240,
        nextBillNo: 313,
        bills: [
          { id: "S-0312", customer: "Farid", detail: label("Cat food × 2, cat litter", "Makanan kucing × 2, pasir kucing"), amount: 89, status: "unpaid" },
          { id: "S-0311", customer: "Aina", detail: label("Dog treats × 3", "Snek anjing × 3"), amount: 36, status: "paid" },
          { id: "S-0310", customer: "Mr Tan", detail: label("Pet shampoo, cat food", "Syampu haiwan, makanan kucing"), amount: 50, status: "paid" },
          { id: "S-0298", customer: "Kumar", detail: label("Cat litter × 4", "Pasir kucing × 4"), amount: 100, status: "overdue" },
        ],
        stock: [
          { id: "cat-food", name: label("Cat food 1.5kg", "Makanan kucing 1.5kg"), quantity: 4, lowAt: 3, price: 32 },
          { id: "cat-litter", name: label("Cat litter 10L", "Pasir kucing 10L"), quantity: 2, lowAt: 3, price: 25 },
          { id: "shampoo", name: label("Pet shampoo", "Syampu haiwan"), quantity: 12, lowAt: 5, price: 18 },
          { id: "treats", name: label("Dog treats", "Snek anjing"), quantity: 9, lowAt: 4, price: 12 },
        ],
        bookings: [],
      },
    },
    service: {
      label: label("Service", "Servis"),
      title: label("Your service business", "Bisnes servis anda"),
      tabs: [
        { id: "today", label: label("Today", "Hari ni") },
        { id: "customers", label: label("Customers", "Customer") },
        { id: "bookings", label: label("Bookings", "Booking") },
        { id: "bills", label: label("Invoices", "Invois") },
      ],
      billsHeading: label("Invoices", "Invois"),
      billPrefix: "INV-",
      stockUnit: label("left", "lagi"),
      hint: label("Open Bookings and mark a job as done. Then check Invoices and Today.", "Buka Booking dan tanda satu kerja dah siap. Lepas tu tengok Invois dan Hari ni."),
      customers: [
        { name: "Farid", note: label("3 jobs this year", "3 kerja tahun ni") },
        { name: "Mei Ling", note: label("Service every 4 months", "Servis setiap 4 bulan") },
        { name: "Aina", note: label("2 units at home", "2 unit kat rumah") },
        { name: "Mr Tan", note: label("New customer", "Customer baru") },
        { name: "Kumar", note: label("Shop lot, 4 units", "Lot kedai, 4 unit") },
        { name: "Siti", note: label("1 job last year", "1 kerja tahun lepas") },
      ],
      start: {
        collected: 480,
        nextBillNo: 1044,
        bills: [
          { id: "INV-1041", customer: "Farid", detail: label("Chemical wash, 3 units", "Cuci kimia, 3 unit"), amount: 350, status: "overdue" },
          { id: "INV-1042", customer: "Mei Ling", detail: label("Aircond service, 1 unit", "Servis aircond, 1 unit"), amount: 120, status: "unpaid" },
          { id: "INV-1043", customer: "Aina", detail: label("Aircond service, 2 units", "Servis aircond, 2 unit"), amount: 180, status: "paid" },
        ],
        stock: [],
        bookings: [
          { id: "job-1", time: "9:00", customer: "Aina", job: label("Aircond service, 2 units", "Servis aircond, 2 unit"), amount: 180, done: true },
          { id: "job-2", time: "11:30", customer: "Mr Tan", job: label("Aircond repair", "Baiki aircond"), amount: 250, done: false },
          { id: "job-3", time: "2:30", customer: "Kumar", job: label("New unit installation", "Pasang unit baru"), amount: 600, done: false },
          { id: "job-4", time: "4:30", customer: "Siti", job: label("Chemical wash, 1 unit", "Cuci kimia, 1 unit"), amount: 150, done: false },
        ],
      },
    },
    supplier: {
      label: label("Supplier", "Pembekal"),
      title: label("Your company", "Syarikat anda"),
      tabs: [
        { id: "today", label: label("Today", "Hari ni") },
        { id: "customers", label: label("Customers", "Customer") },
        { id: "bills", label: label("Quotations", "Quotation") },
        { id: "stock", label: label("Stock", "Stok") },
      ],
      billsHeading: label("Quotations and invoices", "Quotation dan invois"),
      billPrefix: "INV-",
      stockUnit: label("cartons", "karton"),
      hint: label("Open Quotations and make an invoice for Mr Lim. Then check Stock.", "Buka Quotation dan buat invois untuk Mr Lim. Lepas tu check Stok."),
      customers: [
        { name: "Mr Lim", note: label("Restaurant · orders monthly", "Restoran · order setiap bulan") },
        { name: "Daniel", note: label("Café · new customer", "Kafe · customer baru") },
        { name: "Pn. Rohana", note: label("Hotel · orders every 2 weeks", "Hotel · order setiap 2 minggu") },
        { name: "Kak Zah", note: label("Catering · orders weekly", "Katering · order setiap minggu") },
      ],
      start: {
        collected: 2150,
        nextBillNo: 521,
        bills: [
          { id: "Q-208", customer: "Mr Lim", detail: label("Takeaway boxes × 20 cartons", "Bekas makanan × 20 karton"), amount: 1200, status: "quote", stockId: "boxes", quantity: 20 },
          { id: "Q-207", customer: "Daniel", detail: label("Paper cups × 10 cartons", "Cawan kertas × 10 karton"), amount: 650, status: "quote", stockId: "cups", quantity: 10 },
          { id: "INV-0519", customer: "Pn. Rohana", detail: label("Paper bags × 40 cartons", "Beg kertas × 40 karton"), amount: 2400, status: "overdue" },
          { id: "INV-0520", customer: "Kak Zah", detail: label("Takeaway boxes × 15 cartons", "Bekas makanan × 15 karton"), amount: 900, status: "unpaid" },
        ],
        stock: [
          { id: "boxes", name: label("Takeaway boxes", "Bekas makanan"), quantity: 24, lowAt: 10 },
          { id: "cups", name: label("Paper cups", "Cawan kertas"), quantity: 30, lowAt: 10 },
          { id: "bags", name: label("Paper bags", "Beg kertas"), quantity: 6, lowAt: 10 },
          { id: "straws", name: label("Paper straws", "Straw kertas"), quantity: 40, lowAt: 10 },
        ],
        bookings: [],
      },
    },
  };
}

export const DEMO_PRESETS = demoPresets("en");
const malayPresets = demoPresets("ms");

export function getDemoPresets(locale: Locale) {
  return locale === "ms" ? malayPresets : DEMO_PRESETS;
}

/** "RM 1,240". Written by hand so the server and the browser always agree. */
export function formatRM(amount: number): string {
  return `RM ${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function startDemo(business: BusinessId, locale: Locale = "en"): DemoState {
  return { ...getDemoPresets(locale)[business].start, business, message: null };
}

export function isLow(item: StockItem): boolean {
  return item.quantity <= item.lowAt;
}

function isOwed(bill: Bill): boolean {
  return bill.status === "unpaid" || bill.status === "overdue";
}

function sumOf(bills: Bill[]): number {
  return bills.reduce((total, bill) => total + bill.amount, 0);
}

export function amountToCollect(state: DemoState): number {
  return sumOf(state.bills.filter(isOwed));
}

export function amountOwedBy(state: DemoState, customer: string): number {
  return sumOf(state.bills.filter((bill) => isOwed(bill) && bill.customer === customer));
}

function plural(count: number, one: string, many: string): string {
  return `${count} ${count === 1 ? one : many}`;
}

/** What the owner should look at today, worst first. */
export function getAlerts(state: DemoState, locale: Locale = "en"): DemoAlert[] {
  const alerts: DemoAlert[] = [];

  const overdue = state.bills.filter((bill) => bill.status === "overdue");
  if (overdue.length > 0) {
    alerts.push({
      tab: "bills",
      tone: "red",
      text: locale === "ms"
        ? `${overdue.length} bayaran overdue · ${formatRM(sumOf(overdue))}`
        : `${plural(overdue.length, "overdue payment", "overdue payments")} · ${formatRM(sumOf(overdue))}`,
    });
  }

  const low = state.stock.filter(isLow);
  if (low.length > 0) {
    alerts.push({
      tab: "stock",
      tone: "amber",
      text: locale === "ms"
        ? `${low.length} barang dah nak habis`
        : `${plural(low.length, "item is", "items are")} running low`,
    });
  }

  const jobsLeft = state.bookings.filter((booking) => !booking.done);
  if (jobsLeft.length > 0) {
    alerts.push({
      tab: "bookings",
      tone: "blue",
      text: locale === "ms"
        ? `${jobsLeft.length} kerja belum siap hari ni`
        : `${plural(jobsLeft.length, "job", "jobs")} still to do today`,
    });
  }

  const quotes = state.bills.filter((bill) => bill.status === "quote");
  if (quotes.length > 0) {
    alerts.push({
      tab: "bills",
      tone: "blue",
      text: locale === "ms"
        ? `${quotes.length} quotation tunggu jawapan`
        : `${plural(quotes.length, "quotation", "quotations")} waiting for an answer`,
    });
  }

  return alerts;
}

function nextBillId(state: DemoState): string {
  const prefix = DEMO_PRESETS[state.business].billPrefix;
  return `${prefix}${String(state.nextBillNo).padStart(4, "0")}`;
}

export function reduceDemo(state: DemoState, action: DemoAction, locale: Locale = "en"): DemoState {
  switch (action.type) {
    case "reset":
      return startDemo(action.business, locale);

    case "pay": {
      const bill = state.bills.find((entry) => entry.id === action.billId);
      if (!bill || !isOwed(bill)) return state;
      return {
        ...state,
        collected: state.collected + bill.amount,
        bills: state.bills.map((entry) =>
          entry === bill ? { ...entry, status: "paid" } : entry,
        ),
        message: locale === "ms"
          ? `${bill.customer} dah bayar ${formatRM(bill.amount)}. Jumlah kutipan hari ni dah naik.`
          : `${bill.customer} paid ${formatRM(bill.amount)}. "Collected today" went up.`,
      };
    }

    case "invoice": {
      const quote = state.bills.find((entry) => entry.id === action.billId);
      if (!quote || quote.status !== "quote") return state;
      const id = nextBillId(state);
      const item = state.stock.find((entry) => entry.id === quote.stockId);
      const taken = Math.min(quote.quantity ?? 0, item?.quantity ?? 0);
      const unit = getDemoPresets(locale)[state.business].stockUnit;
      const invoiceMessage = locale === "ms"
        ? `Invois ${id} untuk ${quote.customer} dah siap.`
        : `Invoice ${id} made for ${quote.customer}.`;
      const stockMessage = locale === "ms"
        ? `${taken} ${unit} ${item?.name.toLowerCase()} ditolak daripada stok.`
        : `${taken} ${unit} of ${item?.name.toLowerCase()} left the stock.`;
      return {
        ...state,
        nextBillNo: state.nextBillNo + 1,
        bills: state.bills.map((entry) =>
          entry === quote ? { ...entry, id, status: "unpaid" } : entry,
        ),
        stock: state.stock.map((entry) =>
          entry === item ? { ...entry, quantity: entry.quantity - taken } : entry,
        ),
        message: item ? `${invoiceMessage} ${stockMessage}` : invoiceMessage,
      };
    }

    case "sell": {
      const item = state.stock.find((entry) => entry.id === action.stockId);
      if (!item || item.price === undefined || item.quantity === 0) return state;
      const left = item.quantity - 1;
      const becameLow = !isLow(item) && left <= item.lowAt;
      return {
        ...state,
        collected: state.collected + item.price,
        nextBillNo: state.nextBillNo + 1,
        bills: [
          { id: nextBillId(state), customer: locale === "ms" ? "Customer walk-in" : "Walk-in customer", detail: item.name, amount: item.price, status: "paid" },
          ...state.bills,
        ],
        stock: state.stock.map((entry) =>
          entry === item ? { ...entry, quantity: left } : entry,
        ),
        message: locale === "ms"
          ? `Dah jual 1 ${item.name.toLowerCase()}. Tinggal ${left}.${becameLow ? " Ada alert stok dekat Hari ni." : ""}`
          : `Sold 1 ${item.name.toLowerCase()}. ${left} left.${becameLow ? " Today now shows a low-stock alert." : ""}`,
      };
    }

    case "restock": {
      const item = state.stock.find((entry) => entry.id === action.stockId);
      if (!item) return state;
      const quantity = item.quantity + RESTOCK_BY;
      return {
        ...state,
        stock: state.stock.map((entry) =>
          entry === item ? { ...entry, quantity } : entry,
        ),
        message: locale === "ms"
          ? `Stok ${item.name.toLowerCase()} dah ditambah. Sekarang ada ${quantity}.`
          : `${item.name} restocked. ${quantity} in stock now.`,
      };
    }

    case "finish": {
      const booking = state.bookings.find((entry) => entry.id === action.bookingId);
      if (!booking || booking.done) return state;
      const id = nextBillId(state);
      return {
        ...state,
        nextBillNo: state.nextBillNo + 1,
        bookings: state.bookings.map((entry) =>
          entry === booking ? { ...entry, done: true } : entry,
        ),
        bills: [
          { id, customer: booking.customer, detail: booking.job, amount: booking.amount, status: "unpaid" },
          ...state.bills,
        ],
        message: locale === "ms"
          ? `Kerja dah siap. Sistem terus buat invois ${id} untuk ${formatRM(booking.amount)}.`
          : `Job done. Invoice ${id} for ${formatRM(booking.amount)} was made by itself.`,
      };
    }
  }
}
