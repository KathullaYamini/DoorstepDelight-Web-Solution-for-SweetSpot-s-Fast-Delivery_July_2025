import React from "react";
import {
  Card,
  CardContent
} from "./card.jsx"; // Reverted to original import
import { Bar, Line, Pie, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  // Updated main and alt colors to blue shades
  const mainColor = "rgba(59, 130, 246, 0.85)"; // Tailwind blue-500 equivalent
  const altColor = "rgba(29, 78, 216, 0.7)";  // Darker blue shade

  const smallChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
  };

  const kpiStyle = "text-xl font-semibold text-[rgb(59,59,79)]"; // Matching the dark text from login page

  // 1. Overview KPIs
  const kpis = [
    { label: "Total Orders", value: "1,250" },
    { label: "Total Revenue", value: "₹2.5L" },
    { label: "New Customers", value: "320" },
    { label: "Top Cake", value: "Chocolate Truffle" },
    { label: "Avg. Delivery Time", value: "32 mins" },
    { label: "Avg. Rating", value: "4.7★" },
  ];

  // 2. Sales Performance
  const orderData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Orders",
      data: [50, 75, 60, 90, 120, 80, 100],
      backgroundColor: mainColor, // Using main blue color
    }],
  };

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [{
      label: "Revenue",
      data: [1200, 1800, 1600, 2000, 2200],
      borderColor: mainColor, // Using main blue color
      backgroundColor: "rgba(59, 130, 246, 0.2)", // Lighter blue for fill
    }],
  };

  // 3. Product Insights
  const topCakesData = {
    labels: ["Chocolate", "Vanilla", "Red Velvet", "Fruit", "Black Forest"],
    datasets: [{
      data: [300, 250, 150, 200, 180],
      backgroundColor: [
        mainColor,
        "rgba(96, 165, 250, 0.92)", // blue-400 equivalent
        "rgba(147, 197, 253, 1)",  // blue-300 equivalent
        "rgba(59, 130, 246, 0.65)", // main blue with more transparency
        "rgba(29, 78, 216, 0.925)", // Darker blue
      ],
    }],
  };

  // 4. Customer Insights (dummy)
  const customerData = {
    labels: ["New", "Returning"],
    datasets: [{
      data: [70, 30],
      backgroundColor: [mainColor, "rgba(59, 130, 246, 0.65)"], // Blue shades
    }],
  };

  // 5. Order & Delivery
  const deliveryData = {
    labels: ["<30 min", "30-45 min", ">45 min"],
    datasets: [{
      label: "Deliveries",
      data: [60, 30, 10],
      backgroundColor: [mainColor, "rgba(96, 165, 250, 1)", "rgba(147, 197, 253, 0.92)"], // Blue shades
    }],
  };

  // 6. Marketing & Campaigns (dummy)
  const promoData = {
    labels: ["No Promo", "10% Off", "BOGO"],
    datasets: [{
      data: [400, 300, 100],
      backgroundColor: [mainColor, "rgba(96, 165, 250, 0.85)", "rgba(147, 197, 253, 1)"], // Blue shades
    }],
  };

  return (
    <div className="bg-white min-h-screen p-8 font-[Parastoo]">
      <div className="bg-blue-100 p-4 rounded-xl mb-8"> {/* Updated background color */}
        <h1 className="text-3xl font-bold text-blue-800 text-center">Sweetspot Analytics</h1> {/* Updated text color */}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Section 1: KPIs */}
        {kpis.map((kpi, index) => (
          <Card key={index} className="text-center p-4">
            <CardContent>
              <div className="text-2xl text-blue-600 font-bold">{kpi.value}</div> {/* Updated text color */}
              <div className="text-[rgb(79,79,79)] italic text-sm mt-1">{kpi.label}</div> {/* Updated text color */}
            </CardContent>
          </Card>
        ))}

        {/* Section 2: Sales */}
        <Card>
          <CardContent>
            <h2 className={kpiStyle}>Weekly Orders</h2>
            <Bar data={orderData} /> {/* Reverted to original, no options here */}
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <h2 className={kpiStyle}>Monthly Revenue</h2>
            <Line data={revenueData} /> {/* Reverted to original, no options here */}
          </CardContent>
        </Card>

        {/* Section 3: Product Insights */}
        <Card>
        <CardContent>
          <h2 className={kpiStyle}>Top-Selling Cakes</h2>
          <div className="h-[200px]">
          <Pie data={topCakesData} options={smallChartOptions} />
          </div>
        </CardContent>
        </Card>

        {/* Section 4: Customer Insights */}
        <Card>
        <CardContent>
          <h2 className={kpiStyle}>Customer Types</h2>
          <div className="h-[200px]">
          <Doughnut data={customerData} options={smallChartOptions} />
          </div>
          </CardContent>
          </Card>


        {/* Section 5: Delivery Time Distribution */}
        <Card>
          <CardContent>
            <h2 className={kpiStyle}>Delivery Time Insights</h2>
            <Bar data={deliveryData} /> {/* Reverted to original, no options here */}
          </CardContent>
        </Card>

        {/* Section 6: Promo Effectiveness */}
        <Card>
          <CardContent>
          <h2 className={kpiStyle}>Promotions & Discounts</h2>
            <div className="h-[200px]">
              <Doughnut data={promoData} options={smallChartOptions} />
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default Dashboard;
