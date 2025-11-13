import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

type ActivityGridProps = {
  activityData: Record<number, Record<number, Record<number, number>>>;
};

function ActivityGrid({ activityData }: ActivityGridProps) {
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  // Get intensity color based on activity level (0-4)
  const getIntensityColor = (intensity: number) => {
    const colors = [
      '#f0f0f0', // 0 - no activity
      '#c6e48b', // 1 - low
      '#7bc96f', // 2 - medium-low  
      '#239a3b', // 3 - medium-high
      '#196127'  // 4 - high
    ];
    return colors[Math.min(intensity, 4)] || colors[0];
  };

  // Calculate daily totals for a simplified grid
  const getDailyActivity = () => {
    const dailyTotals: { month: number; day: number; total: number }[] = [];
    
    // Only show current month for simplicity (month 1 = February)
    const currentMonth = 1;
    if (activityData[currentMonth]) {
      for (let day = 0; day < 28; day++) { // February has 28 days
        if (activityData[currentMonth][day]) {
          let dayTotal = 0;
          for (let hour = 0; hour < 24; hour++) {
            dayTotal += activityData[currentMonth][day][hour] || 0;
          }
          dailyTotals.push({ 
            month: currentMonth, 
            day, 
            total: Math.min(Math.floor(dayTotal / 6), 4) // Normalize to 0-4 scale
          });
        }
      }
    }
    
    return dailyTotals;
  };

  const dailyActivity = getDailyActivity();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>February Activity Heatmap</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.gridContainer}>
          {/* Week labels */}
          <View style={styles.weekLabels}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <Text key={day} style={styles.weekLabel}>{day}</Text>
            ))}
          </View>
          
          {/* Activity grid */}
          <View style={styles.grid}>
            {Array.from({ length: 4 }, (_, week) => (
              <View key={week} style={styles.week}>
                {Array.from({ length: 7 }, (_, dayOfWeek) => {
                  const dayIndex = week * 7 + dayOfWeek;
                  const activityDay = dailyActivity.find(d => d.day === dayIndex);
                  const intensity = activityDay ? activityDay.total : 0;
                  
                  return (
                    <View 
                      key={dayOfWeek}
                      style={[
                        styles.day,
                        { backgroundColor: getIntensityColor(intensity) }
                      ]}
                    />
                  );
                })}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      
      {/* Legend */}
      <View style={styles.legend}>
        <Text style={styles.legendText}>Less</Text>
        <View style={styles.legendColors}>
          {[0, 1, 2, 3, 4].map((level) => (
            <View 
              key={level}
              style={[
                styles.legendSquare,
                { backgroundColor: getIntensityColor(level) }
              ]}
            />
          ))}
        </View>
        <Text style={styles.legendText}>More</Text>
      </View>
    </View>
  );
}

export default ActivityGrid;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  gridContainer: {
    flexDirection: 'row',
  },
  weekLabels: {
    marginRight: 8,
  },
  weekLabel: {
    fontSize: 10,
    color: '#666',
    height: 12,
    marginBottom: 2,
    textAlign: 'right',
    width: 24,
  },
  grid: {
    flexDirection: 'row',
  },
  week: {
    marginRight: 2,
  },
  day: {
    width: 10,
    height: 10,
    marginBottom: 2,
    borderRadius: 1,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  legendText: {
    fontSize: 10,
    color: '#666',
    marginHorizontal: 8,
  },
  legendColors: {
    flexDirection: 'row',
  },
  legendSquare: {
    width: 8,
    height: 8,
    marginHorizontal: 1,
    borderRadius: 1,
  },
});