import React from 'react';

const styles = {
  tableContainer: {
    overflowX: 'auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  thead: {
    backgroundColor: '#f1f5f9',
    borderBottom: '2px solid #e2e8f0'
  },
  th: {
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#1e293b',
    fontSize: '14px'
  },
  td: {
    padding: '12px 16px',
    borderBottom: '1px solid #e2e8f0',
    fontSize: '14px',
    color: '#1e293b'
  },
  tr: {
    transition: 'background-color 0.2s'
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600'
  },
  badgeApproved: {
    backgroundColor: '#dcfce7',
    color: '#166534'
  },
  badgePending: {
    backgroundColor: '#fef3c7',
    color: '#92400e'
  },
  badgeRejected: {
    backgroundColor: '#fee2e2',
    color: '#991b1b'
  }
};

export function DataTable({ columns, data, onRowClick, actions }) {
  const getBadgeStyle = (status) => {
    switch (status) {
      case 'approved':
        return styles.badgeApproved;
      case 'pending':
        return styles.badgePending;
      case 'rejected':
        return styles.badgeRejected;
      default:
        return {};
    }
  };

  return (
    <div style={styles.tableContainer}>
      <table style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            {columns.map(col => (
              <th key={col.key} style={styles.th}>
                {col.label}
              </th>
            ))}
            {actions && <th style={styles.th}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((row, idx) => (
              <tr
                key={row.id || idx}
                style={styles.tr}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fff'}
              >
                {columns.map(col => (
                  <td key={col.key} style={styles.td}>
                    {col.render ? (
                      col.render(row[col.key], row)
                    ) : col.isBadge ? (
                      <span style={{ ...styles.badge, ...getBadgeStyle(row[col.key]) }}>
                        {row[col.key]}
                      </span>
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
                {actions && (
                  <td style={styles.td}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {actions.map(action => (
                        <button
                          key={action.id}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '4px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '12px',
                            backgroundColor: action.color,
                            color: '#fff',
                            transition: 'opacity 0.2s'
                          }}
                          onClick={() => action.onClick(row)}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} style={{ ...styles.td, textAlign: 'center', color: '#94a3b8' }}>
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
