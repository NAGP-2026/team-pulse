/**
 * AWS Lambda Function: TeamPulse Streak & Badge Calculator
 * Triggered asynchronously via Amazon EventBridge when activity events occur.
 */

exports.handler = async (event) => {
    console.log("==========================================");
    console.log("Received EventBridge Activity Event:", JSON.stringify(event, null, 2));
    console.log("==========================================");

    try {
        // Extract activity details from EventBridge event payload
        const detail = event.detail || event;
        const userId = detail.userId || 'u-1';
        const activityType = detail.activityType || 'general';
        const value = detail.value || 0;

        console.log(`Processing streak update for User: ${userId}, Activity: ${activityType}, Value: ${value}`);

        // Business logic simulation: Calculate streak & update badges
        const updatedStreak = 8; // Incremented streak
        const badgeAwarded = value >= 10000 ? 'Step Master' : 'Consistency Champion';

        console.log(`Success: Streak updated to ${updatedStreak} days. Badge awarded: ${badgeAwarded}`);

        return {
            statusCode: 200,
            body: JSON.stringify({
                message: "Streak and badge processed successfully by Lambda",
                userId,
                updatedStreak,
                badgeAwarded,
                timestamp: new Date().toISOString()
            })
        };
    } catch (error) {
        console.error("Error processing streak calculation:", error);
        throw error;
    }
};
