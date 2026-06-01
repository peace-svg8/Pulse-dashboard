import { useMemo } from 'react';
import { useDateRange } from '../context/DateRangeContext';
import {
  getFilteredDailyRevenue,
  getFilteredOrders,
  getFilteredProducts,
  getInventoryCatalog
} from '../data/mockData';

export function useFilteredData() {
  const { dateRange } = useDateRange();
  const { startDate, endDate } = dateRange;

  const data = useMemo(() => {
    const dailyRevenue = getFilteredDailyRevenue(startDate, endDate);
    const orders = getFilteredOrders(startDate, endDate);
    const filteredProducts = getFilteredProducts(startDate, endDate);
    const inventory = getInventoryCatalog();

    // Secondary metrics calculations
    const totalRevenue = dailyRevenue.reduce((acc, curr) => acc + curr.revenue, 0);
    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Last period comparison computation for delta percentage.
    // Let's compute duration in days of current interval
    const startObj = new Date(startDate);
    const endObj = new Date(endDate);
    const diffTime = Math.abs(endObj.getTime() - startObj.getTime());
    const lengthDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    // Previous period interval
    const prevEndObj = new Date(startObj);
    prevEndObj.setDate(startObj.getDate() - 1);
    const prevStartObj = new Date(prevEndObj);
    prevStartObj.setDate(prevEndObj.getDate() - (lengthDays - 1));

    const prevStartStr = prevStartObj.toISOString().split('T')[0];
    const prevEndStr = prevEndObj.toISOString().split('T')[0];

    const prevDailyRev = getFilteredDailyRevenue(prevStartStr, prevEndStr);
    const prevOrders = getFilteredOrders(prevStartStr, prevEndStr);

    const prevTotalRevenue = prevDailyRev.reduce((acc, curr) => acc + curr.revenue, 0);
    const prevTotalOrders = prevOrders.length;
    const prevAov = prevTotalOrders > 0 ? prevTotalRevenue / prevTotalOrders : 0;

    // Delta calculations
    const revenueDelta = prevTotalRevenue > 0 ? ((totalRevenue - prevTotalRevenue) / prevTotalRevenue) * 100 : 0;
    const ordersDelta = prevTotalOrders > 0 ? ((totalOrders - prevTotalOrders) / prevTotalOrders) * 100 : 0;
    const aovDelta = prevAov > 0 ? ((averageOrderValue - prevAov) / prevAov) * 100 : 0;

    return {
      dailyRevenue,
      orders,
      products: filteredProducts,
      inventory,
      summary: {
        totalRevenue,
        totalOrders,
        averageOrderValue,
        prevTotalRevenue,
        prevTotalOrders,
        prevAov,
        revenueDelta,
        ordersDelta,
        aovDelta
      }
    };
  }, [startDate, endDate]);

  return data;
}
