import React from 'react';

const styles = {
  chartContainer: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e2e8f0'
  },
  chartTitle: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#1e293b'
  },
  barChart: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '16px',
    height: '300px',
    marginBottom: '20px'
  },
  barItem: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  },
  bar: {
    width: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: '4px 4px 0 0',
    transition: 'all 0.3s',
    cursor: 'pointer'
  },
  barLabel: {
    fontSize: '12px',
    color: '#64748b',
    textAlign: 'center',
    marginTop: '8px'
  },
  lineChart: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: '250px',
    position: 'relative'
  },
  linePoint: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px'
  },
  point: {
    width: '12px',
    height: '12px',
    backgroundColor: '#3b82f6',
    borderRadius: '50%',
    cursor: 'pointer'
  }
};

export function BarChart({ title, data, color = '#3b82f6' }) {
  if (!data || data.length === 0) {
    return <div style={styles.chartContainer}><div style={styles.chartTitle}>{title}</div><p>No data</p></div>;
  }

  const maxValue = Math.max(...data.map(d => d.value || 0), 1);

  return (
    <div style={styles.chartContainer}>
      <div style={styles.chartTitle}>{title}</div>
      <div style={styles.barChart}>
        {data.map((item, idx) => {
          const height = Math.max((item.value / maxValue) * 100, 5);
          return (
            <div key={idx} style={styles.barItem}>
              <div
                style={{
                  ...styles.bar,
                  backgroundColor: color,
                  height: `${height}%`
                }}
                title={`${item.label}: ${item.value}`}
                onMouseEnter={(e) => e.target.style.opacity = '0.8'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
              />
              <div style={styles.barLabel}>{item.label}</div>
              <div style={{ fontSize: '12px', fontWeight: '600' }}>{item.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LineChart({ title, data, color = '#3b82f6' }) {
  if (!data || data.length === 0) {
    return <div style={styles.chartContainer}><div style={styles.chartTitle}>{title}</div><p>No data</p></div>;
  }

  const maxValue = Math.max(...data.map(d => d.value || 0), 1);

  return (
    <div style={styles.chartContainer}>
      <div style={styles.chartTitle}>{title}</div>
      <div style={styles.lineChart}>
        {data.map((item, idx) => {
          const height = Math.max((item.value / maxValue) * 100, 2);
          return (
            <div key={idx} style={styles.linePoint}>
              <div
                style={{
                  ...styles.point,
                  backgroundColor: color
                }}
                title={`${item.label}: ${item.value}`}
              />
              <div style={{ fontSize: '11px', color: '#64748b' }}>{item.label}</div>
              <div style={{ fontSize: '12px', fontWeight: '600' }}>{item.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
