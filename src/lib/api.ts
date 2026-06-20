// ===================================
// ShieldAI Backend API Configuration
// ===================================

const API_BASE_URL =
  "https://shieldai-atui.onrender.com";


// ===================================
// AI Prompt Security Scanner API
// ===================================

export async function scanPrompt(data: {
  text: string;
  user_id: string;
  company: string;
  company_type: string;
}) {

  const response = await fetch(
    `${API_BASE_URL}/scan`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error(
      "ShieldAI scan request failed"
    );
  }

  return response.json();

}


// ===================================
// User Login API
// ===================================

export async function loginUser(
  email: string,
  password: string
) {

  const response = await fetch(
    `${API_BASE_URL}/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      "Invalid email or password"
    );
  }

  return response.json();

}


// ===================================
// Dashboard Analytics API
// ===================================

export async function getDashboardData(
  token: string
) {

  const response = await fetch(
    `${API_BASE_URL}/admin/dashboard?token=${token}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch dashboard data"
    );
  }

  return response.json();

}


// ===================================
// Future Enterprise APIs
// ===================================

export async function getIncidents() {

  return [
    {
      id: 1,
      threat: "API Key Exposure",
      status: "BLOCKED",
    },
  ];

}


export async function getAnalytics() {

  return {
    securityScore: 96,
    threatsBlocked: 324,
    activeUsers: 2456,
  };

}