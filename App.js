import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, DollarSign, Eye, Heart, Share2, Target, AlertCircle } from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Data
  const campaignData = [
    { name: '#SuaVinamilkMoiNgay', budget: 45, spent: 45, views: 89, engagement: 2.3, roi: 185, revenue: 128.25 },
    { name: 'Influencer Collab', budget: 35, spent: 35, views: 67, engagement: 1.8, roi: 165, revenue: 92.75 },
    { name: 'Green Farm Launch', budget: 34.75, spent: 34.75, views: 102, engagement: 3.1, roi: 210, revenue: 107.73 }
  ];

  const dailyPerformance = [
    { date: '01/07', spend: 3.2, views: 8.5, revenue: 6.1, roi: 191 },
    { date: '08/07', spend: 3.8, views: 9.2, revenue: 7.3, roi: 192 },
    { date: '15/07', spend: 4.1, views: 10.1, revenue: 8.2, roi: 200 },
    { date: '22/07', spend: 3.9, views: 9.8, revenue: 7.8, roi: 200 },
    { date: '29/07', spend: 3.5, views: 8.9, revenue: 6.9, roi: 197 },
    { date: '05/08', spend: 3.7, views: 9.4, revenue: 7.1, roi: 192 },
    { date: '12/08', spend: 4.2, views: 11.2, revenue: 8.8, roi: 210 },
    { date: '19/08', spend: 4.0, views: 10.5, revenue: 8.4, roi: 210 },
    { date: '26/08', spend: 3.6, views: 9.1, revenue: 7.2, roi: 200 },
    { date: '02/09', spend: 3.8, views: 9.7, revenue: 7.6, roi: 200 },
    { date: '09/09', spend: 4.3, views: 11.8, revenue: 9.2, roi: 214 },
    { date: '16/09', spend: 4.1, views: 10.9, revenue: 8.7, roi: 212 },
    { date: '23/09', spend: 3.9, views: 10.2, revenue: 8.1, roi: 208 },
    { date: '30/09', spend: 3.7, views: 9.6, revenue: 7.5, roi: 203 }
  ];

  const contentTypeData = [
    { type: 'Product Demo', value: 35, color: '#3B82F6' },
    { type: 'User Generated', value: 28, color: '#10B981' },
    { type: 'Behind Scenes', value: 15, color: '#F59E0B' },
    { type: 'Celebrity Collab', value: 12, color: '#EF4444' },
    { type: 'Educational', value: 10, color: '#8B5CF6' }
  ];

  const kpiMetrics = [
    { label: 'Total Budget', value: '114.75B VNĐ', icon: DollarSign, color: 'bg-blue-500', change: '+6.25%' },
    { label: 'Total Spent', value: '114.75B VNĐ', icon: Target, color: 'bg-green-500', change: '100%' },
    { label: 'Total Views', value: '258M', icon: Eye, color: 'bg-purple-500', change: '+23%' },
    { label: 'Engagement', value: '7.2M', icon: Heart, color: 'bg-pink-500', change: '+18%' },
    { label: 'Avg ROI', value: '190%', icon: TrendingUp, color: 'bg-emerald-500', change: '+12%' },
    { label: 'Est. Revenue', value: '218B VNĐ', icon: DollarSign, color: 'bg-orange-500', change: '+15%' }
  ];

  const OverviewTab = () => (
    <div className="space-y-6">
      <div className="kpi-grid">
        {kpiMetrics.map((metric, idx) => (
          <div key={idx} className="kpi-card">
            <div className="kpi-header">
              <div className={`kpi-icon ${metric.color}`}>
                <metric.icon className="w-5 h-5 text-white" />
              </div>
              <span className="kpi-change">{metric.change}</span>
            </div>
            <p className="kpi-value">{metric.value}</p>
            <p className="kpi-label">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="chart-container">
        <h3 className="chart-title">Daily Performance Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dailyPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="spend" stroke="#3B82F6" name="Spend (B VNĐ)" strokeWidth={2} />
            <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#10B981" name="Revenue (B VNĐ)" strokeWidth={2} />
            <Line yAxisId="right" type="monotone" dataKey="roi" stroke="#F59E0B" name="ROI (%)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-grid">
        <div className="chart-container">
          <h3 className="chart-title">Campaign Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={campaignData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="views" fill="#3B82F6" name="Views (M)" />
              <Bar dataKey="engagement" fill="#10B981" name="Engagement (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="chart-title">Content Type Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={contentTypeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ type, percent }) => `${type}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {contentTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const CampaignsTab = () => (
    <div className="space-y-6">
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Budget</th>
              <th>Views</th>
              <th>Engagement</th>
              <th>ROI</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {campaignData.map((campaign, idx) => (
              <tr key={idx}>
                <td className="font-medium">{campaign.name}</td>
                <td>{campaign.budget}B VNĐ</td>
                <td>{campaign.views}M</td>
                <td>{campaign.engagement}M</td>
                <td>
                  <span className={`roi-tag ${
                    campaign.roi >= 200 ? 'roi-high' : 
                    campaign.roi >= 180 ? 'roi-medium' : 
                    'roi-low'
                  }`}>
                    {campaign.roi}%
                  </span>
                </td>
                <td>{campaign.revenue}B VNĐ</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="chart-container">
        <h3 className="chart-title">ROI Comparison by Campaign</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={campaignData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={150} />
            <Tooltip />
            <Legend />
            <Bar dataKey="roi" fill="#10B981" name="ROI (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const ForecastTab = () => {
    const forecastData = [
      { month: 'Oct', actual: 218, predicted: 235, confidence: 'high' },
      { month: 'Nov', actual: null, predicted: 248, confidence: 'high' },
      { month: 'Dec', actual: null, predicted: 265, confidence: 'medium' }
    ];

    return (
      <div className="space-y-6">
        <div className="forecast-box">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="forecast-title">Q4/2025 Revenue Forecast</h3>
              <p className="forecast-desc">Dự báo dựa trên mô hình Machine Learning phân tích xu hướng Q3 và yếu tố mùa vụ.</p>
              <div className="forecast-grid">
                <div className="forecast-item">
                  <p className="forecast-label">Conservative</p>
                  <p className="forecast-value text-blue-600">728B VNĐ</p>
                </div>
                <div className="forecast-item highlight">
                  <p className="forecast-label">Most Likely</p>
                  <p className="forecast-value text-green-600">748B VNĐ</p>
                </div>
                <div className="forecast-item">
                  <p className="forecast-label">Optimistic</p>
                  <p className="forecast-value text-purple-600">785B VNĐ</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-grid">
          <div className="chart-container">
            <h3 className="chart-title">Optimization Recommendations</h3>
            <ul className="space-y-3">
              <li className="recommendation">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold">Increase Product Demo Content</p>
                  <p className="text-sm text-gray-600">ROI cao nhất (220%), nên tăng 15% budget</p>
                </div>
              </li>
              <li className="recommendation">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold">Optimize Posting Schedule</p>
                  <p className="text-sm text-gray-600">8-10 AM và 8-10 PM có engagement cao nhất</p>
                </div>
              </li>
              <li className="recommendation">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold">Expand Micro-Influencer Network</p>
                  <p className="text-sm text-gray-600">CPE thấp hơn 40% so với macro-influencers</p>
                </div>
              </li>
              <li className="recommendation">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold">Test TikTok Shop Integration</p>
                  <p className="text-sm text-gray-600">Dự kiến tăng conversion rate 25-30%</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="chart-container">
            <h3 className="chart-title">Q4 Budget Allocation</h3>
            <div className="space-y-4">
              <div className="budget-item">
                <div className="budget-header">
                  <span>Product Demo</span>
                  <span>40B VNĐ (35%)</span>
                </div>
                <div className="budget-bar">
                  <div className="budget-fill bg-blue-600" style={{width: '35%'}}></div>
                </div>
              </div>
              <div className="budget-item">
                <div className="budget-header">
                  <span>User Generated</span>
                  <span>32B VNĐ (28%)</span>
                </div>
                <div className="budget-bar">
                  <div className="budget-fill bg-green-600" style={{width: '28%'}}></div>
                </div>
              </div>
              <div className="budget-item">
                <div className="budget-header">
                  <span>Influencer Collab</span>
                  <span>23B VNĐ (20%)</span>
                </div>
                <div className="budget-bar">
                  <div className="budget-fill bg-purple-600" style={{width: '20%'}}></div>
                </div>
              </div>
              <div className="budget-item">
                <div className="budget-header">
                  <span>TikTok Shop</span>
                  <span>12B VNĐ (10%)</span>
                </div>
                <div className="budget-bar">
                  <div className="budget-fill bg-orange-600" style={{width: '10%'}}></div>
                </div>
              </div>
              <div className="budget-item">
                <div className="budget-header">
                  <span>Testing & Others</span>
                  <span>8B VNĐ (7%)</span>
                </div>
                <div className="budget-bar">
                  <div className="budget-fill bg-gray-600" style={{width: '7%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="App">
      <div className="container">
        {/* Header */}
        <div className="header">
          <div>
            <h1>VINAMILK TIKTOK MARKETING</h1>
            <p>QUẢN LÝ VÀ TỐI ƯU HÓA CHIẾN DỊCh Q3/2025</p>
          </div>
          <div className="roi-badge">
            <p className="roi-label">Overall Performance</p>
            <p className="roi-value">190% ROI</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div className="tab-buttons">
            <button
              onClick={() => setActiveTab('overview')}
              className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('campaigns')}
              className={`tab-button ${activeTab === 'campaigns' ? 'active' : ''}`}
            >
              Campaigns
            </button>
            <button
              onClick={() => setActiveTab('forecast')}
              className={`tab-button ${activeTab === 'forecast' ? 'active' : ''}`}
            >
              Forecast & Optimization
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'campaigns' && <CampaignsTab />}
            {activeTab === 'forecast' && <ForecastTab />}
          </div>
        </div>

        {/* Footer */}
        <div className="footer">
          <p>© 2025 Vinamilk Marketing Analytics | Data updated: 30/09/2025</p>
        </div>
      </div>
    </div>
  );
}

export default App;