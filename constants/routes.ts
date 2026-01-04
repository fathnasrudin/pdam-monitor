export const ROUTES = {
  meter: {
    add: {
      path: "/meter/add",
    },
  },
  invoices: {
    detail: {
      buildPath: ({
        invoiceId,
        userId,
      }: {
        invoiceId: string;
        userId: string;
      }) => `/dashboard/customers/${userId}/invoices/${invoiceId}`,
    },
  },
  payments: {
    add: {
      path: "/payments/add",
    },
  },
  auth: {
    login: {
      path: "/auth/login",
    },
    register: {
      path: "/auth/register",
    },
  },
  customers: {
    list: {
      path: "/dashboard/customers",
    },
    detail: {
      buildPath: (userId: string) => `/dashboard/customers/${userId}`,
    },
  },
};
