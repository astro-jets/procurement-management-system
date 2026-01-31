// types.ts
export type RequestStatus = "Pending" | "Approved" | "Rejected" | "In Progress";

export interface PurchaseRequest {
  id: string;
  itemDescription: string;
  department: string;
  estimatedCost: number;
  status: RequestStatus;
  dateSubmitted: string;
  requester: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  complianceStatus: "Active" | "Expired";
  rating: number;
}

// types.ts (Expanded)
export interface Invoice {
  id: string;
  vendorName: string;
  amount: number;
  status: "Paid" | "Pending" | "Overdue";
  dateReceived: string;
  purchaseOrderId: string;
}

export interface Quotation {
  id: string;
  vendorName: string;
  price: number;
  complianceChecked: boolean;
  deliveryTime: string; // e.g., "5 Days"
  isSelected: boolean;
}

export interface MonthlyExpenditure {
  month: string;
  amount: number;
}
