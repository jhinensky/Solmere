import { Dimensions, StyleSheet, Text, View } from 'react-native';

type ProgressData = {
  date: string;
  actual: number;
  ideal: number | null;
};

type ProgressChartProps = {
  currentHours: number;
  targetHours: number;
  progressData: ProgressData[];
};

export default function ProgressChart({ 
  currentHours, 
  targetHours, 
  progressData 
}: ProgressChartProps) {
  const screenWidth = Dimensions.get('window').width - 32; // Account for padding
  const chartHeight = 200;
  const progressPercentage = (currentHours / targetHours) * 100;
  
  // Simple visualization using View components
  const renderProgressBar = () => {
    return (
      <View style={styles.progressBarContainer}>
        <View 
          style={[
            styles.progressBarFill, 
            { width: `${Math.min(progressPercentage, 100)}%` }
          ]} 
        />
      </View>
    );
  };

  // Simple line chart representation using dots
  const renderSimpleChart = () => {
    if (progressData.length === 0) return null;
    
    const maxValue = Math.max(...progressData.map(d => d.actual));
    const points = progressData.slice(-10); // Show last 10 data points
    
    return (
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Progress Trend (Last 10 Days)</Text>
        <View style={styles.chartArea}>
          {points.map((point, index) => {
            const height = (point.actual / maxValue) * (chartHeight - 40);
            return (
              <View key={index} style={styles.chartColumn}>
                <View 
                  style={[
                    styles.chartBar,
                    { 
                      height: height,
                      backgroundColor: '#2a9d8f'
                    }
                  ]}
                />
                <Text style={styles.chartLabel}>
                  {point.date.split('-')[2]}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.currentHours}>{currentHours}</Text>
        <Text style={styles.targetHours}>/ {targetHours} hours</Text>
      </View>
      
      {renderProgressBar()}
      
      <Text style={styles.percentageText}>
        {progressPercentage.toFixed(1)}% Complete
      </Text>
      
      {renderSimpleChart()}
    </View>
  );
}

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
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  currentHours: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2a9d8f',
  },
  targetHours: {
    fontSize: 18,
    color: '#666',
    marginLeft: 4,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#2a9d8f',
    borderRadius: 4,
  },
  percentageText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  chartContainer: {
    marginTop: 16,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    justifyContent: 'space-between',
  },
  chartColumn: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 1,
  },
  chartBar: {
    width: '80%',
    backgroundColor: '#2a9d8f',
    borderRadius: 2,
    minHeight: 2,
  },
  chartLabel: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
});