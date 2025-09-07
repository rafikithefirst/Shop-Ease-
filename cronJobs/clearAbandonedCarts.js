import Cart from "../models/Cart.js";
import { scheduleCron } from "../utils/scheduleCron.js";

export const startClearAbandonedCarts = () => {
  // Run every day at midnight (server time)
  scheduleCron("0 0 * * *", async () => {
    console.log("🛒 Cron job: cleaning up abandoned carts...");

    const cutoffTime = new Date(Date.now() - 24 * 60 * 60 * 1000); // 24 hours ago

    try {
      const result = await Cart.deleteMany({
        updatedAt: { $lt: cutoffTime },
        products: { $size: 0 }, // optional: only clear empty carts
      });

      console.log(`🗑️ Deleted ${result.deletedCount} abandoned carts`);
    } catch (error) {
      console.error("❌ Error clearing abandoned carts:", error);
    }
  });
};
