    return {
      inject: ['slots', 'locale'],
      apply,
      App,
      CSS_TEXT,
      DICTS,
      __test: {
        seedState, emptyState, normalizeState, importSummary, exportableState, computeAnalytics,
        createItem, updateItem, setItemActive, createCustomer, createSupplier, createWorkCenter,
        saveBom, getActiveBom, bomUnitMaterialCost,
        createSalesOrder, confirmSalesOrder, cancelSalesOrder, shipSalesOrder, createProductionFromSales,
        createPurchaseOrder, submitPurchaseOrder, cancelPurchaseOrder, receivePurchaseOrder,
        createProductionOrder, releaseProductionOrder, startProduction, reportProduction, finishProduction, cancelProductionOrder,
        computeShortage, requirementsForBom, repriceProduction, productionProgress,
        createInspection, inspectOrder, adjustStock,
        makeSensors, analyzeAsset, createAsset, createMaintenanceOrder, transitionMaintenance, collectReadings,
        latestReading, activityText, formatMoney, formatDate, dateKey, parseDateInput, stockStatus,
        salesOrderAmount, purchaseOrderAmount,
      },
    };
  },
});
