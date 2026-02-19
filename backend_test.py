#!/usr/bin/env python3
"""
Backend API Tests for Dhandhathon Platform
Tests all API endpoints: auth, tasks, rewards, submissions
"""
import requests
import sys
import json
from datetime import datetime

# Use the public URL from frontend .env
BACKEND_URL = "https://tech-dhanda-contest.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

class DhandhathonAPITester:
    def __init__(self):
        self.token = None
        self.user_data = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name}")
        else:
            print(f"❌ {name} - {details}")
        
        self.test_results.append({
            "name": name,
            "success": success,
            "details": details
        })

    def make_request(self, method, endpoint, data=None, headers=None):
        """Make HTTP request with error handling"""
        url = f"{API_BASE}{endpoint}"
        default_headers = {'Content-Type': 'application/json'}
        
        if headers:
            default_headers.update(headers)
            
        if self.token and 'Authorization' not in default_headers:
            default_headers['Authorization'] = f'Bearer {self.token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=default_headers, timeout=30)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=default_headers, timeout=30)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=default_headers, timeout=30)
            elif method == 'DELETE':
                response = requests.delete(url, headers=default_headers, timeout=30)
            else:
                return None, f"Unsupported method: {method}"

            return response, None
        except Exception as e:
            return None, str(e)

    def test_health_endpoints(self):
        """Test basic health endpoints"""
        print("\n🔍 Testing Health Endpoints...")
        
        # Test root endpoint
        response, error = self.make_request('GET', '/')
        if response and response.status_code == 200:
            self.log_test("GET /api/ - Root endpoint", True)
        else:
            self.log_test("GET /api/ - Root endpoint", False, error or f"Status: {response.status_code if response else 'No response'}")

        # Test health endpoint
        response, error = self.make_request('GET', '/health')
        if response and response.status_code == 200:
            self.log_test("GET /api/health - Health check", True)
        else:
            self.log_test("GET /api/health - Health check", False, error or f"Status: {response.status_code if response else 'No response'}")

    def test_seed_data(self):
        """Test seeding data"""
        print("\n🌱 Testing Data Seeding...")
        
        response, error = self.make_request('POST', '/seed')
        if response and response.status_code == 200:
            self.log_test("POST /api/seed - Seed data", True)
        else:
            self.log_test("POST /api/seed - Seed data", False, error or f"Status: {response.status_code if response else 'No response'}")

    def test_user_registration(self):
        """Test user registration"""
        print("\n👤 Testing User Registration...")
        
        timestamp = datetime.now().strftime("%H%M%S")
        test_user = {
            "name": f"Test User {timestamp}",
            "email": f"testuser{timestamp}@example.com",
            "password": "TestPass123!",
            "college": "Test College",
            "phone": "+91 9876543210"
        }
        
        response, error = self.make_request('POST', '/auth/register', test_user)
        if response and response.status_code == 200:
            data = response.json()
            if 'token' in data and 'user' in data:
                self.token = data['token']
                self.user_data = data['user']
                self.log_test("POST /api/auth/register - User registration", True)
                return True
            else:
                self.log_test("POST /api/auth/register - User registration", False, "Missing token or user in response")
        else:
            self.log_test("POST /api/auth/register - User registration", False, error or f"Status: {response.status_code if response else 'No response'}")
        return False

    def test_user_login(self):
        """Test user login with existing user"""
        print("\n🔐 Testing User Login...")
        
        if not self.user_data:
            self.log_test("POST /api/auth/login - User login", False, "No user data for login test")
            return False
            
        login_data = {
            "email": self.user_data['email'],
            "password": "TestPass123!"
        }
        
        response, error = self.make_request('POST', '/auth/login', login_data)
        if response and response.status_code == 200:
            data = response.json()
            if 'token' in data:
                self.token = data['token']  # Update token
                self.log_test("POST /api/auth/login - User login", True)
                return True
            else:
                self.log_test("POST /api/auth/login - User login", False, "Missing token in response")
        else:
            self.log_test("POST /api/auth/login - User login", False, error or f"Status: {response.status_code if response else 'No response'}")
        return False

    def test_get_current_user(self):
        """Test getting current user info"""
        print("\n👤 Testing Current User Endpoint...")
        
        if not self.token:
            self.log_test("GET /api/auth/me - Get current user", False, "No token available")
            return False
            
        response, error = self.make_request('GET', '/auth/me')
        if response and response.status_code == 200:
            data = response.json()
            if 'id' in data and 'email' in data:
                self.log_test("GET /api/auth/me - Get current user", True)
                return True
            else:
                self.log_test("GET /api/auth/me - Get current user", False, "Invalid user data structure")
        else:
            self.log_test("GET /api/auth/me - Get current user", False, error or f"Status: {response.status_code if response else 'No response'}")
        return False

    def test_tasks_endpoints(self):
        """Test task-related endpoints"""
        print("\n📋 Testing Tasks Endpoints...")
        
        # Test get all tasks
        response, error = self.make_request('GET', '/tasks')
        if response and response.status_code == 200:
            tasks = response.json()
            if isinstance(tasks, list):
                self.log_test("GET /api/tasks - Get all tasks", True)
                
                # Test task categories
                categories = set()
                for task in tasks:
                    if 'category' in task:
                        categories.add(task['category'])
                
                expected_categories = {'coding', 'marketing', 'social_media', 'web_dev', 'app_dev'}
                if expected_categories.issubset(categories):
                    self.log_test("Tasks Categories - All 5 categories present", True)
                else:
                    missing = expected_categories - categories
                    self.log_test("Tasks Categories - All 5 categories present", False, f"Missing categories: {missing}")
                    
                # Test get specific task
                if tasks:
                    task_id = tasks[0]['id']
                    response, error = self.make_request('GET', f'/tasks/{task_id}')
                    if response and response.status_code == 200:
                        self.log_test("GET /api/tasks/{id} - Get specific task", True)
                    else:
                        self.log_test("GET /api/tasks/{id} - Get specific task", False, error or f"Status: {response.status_code if response else 'No response'}")
                        
                return tasks
            else:
                self.log_test("GET /api/tasks - Get all tasks", False, "Response is not a list")
        else:
            self.log_test("GET /api/tasks - Get all tasks", False, error or f"Status: {response.status_code if response else 'No response'}")
        return []

    def test_rewards_endpoints(self):
        """Test rewards endpoints"""
        print("\n🏆 Testing Rewards Endpoints...")
        
        response, error = self.make_request('GET', '/rewards')
        if response and response.status_code == 200:
            rewards = response.json()
            if isinstance(rewards, list):
                self.log_test("GET /api/rewards - Get all rewards", True)
                
                # Check for expected rewards
                reward_titles = [r.get('title', '').lower() for r in rewards]
                expected_items = ['iphone', 'macbook', 'cash', 'internship']
                found_items = []
                
                for item in expected_items:
                    for title in reward_titles:
                        if item in title:
                            found_items.append(item)
                            break
                
                if len(found_items) >= 3:  # At least 3 out of 4 expected items
                    self.log_test("Rewards Content - Expected prizes present", True)
                else:
                    self.log_test("Rewards Content - Expected prizes present", False, f"Found only: {found_items}")
                    
                return rewards
            else:
                self.log_test("GET /api/rewards - Get all rewards", False, "Response is not a list")
        else:
            self.log_test("GET /api/rewards - Get all rewards", False, error or f"Status: {response.status_code if response else 'No response'}")
        return []

    def test_submissions_endpoints(self, tasks):
        """Test submission endpoints"""
        print("\n📤 Testing Submissions Endpoints...")
        
        if not self.token:
            self.log_test("Submissions Tests", False, "No authentication token")
            return
            
        if not tasks:
            self.log_test("Submissions Tests", False, "No tasks available for submission")
            return

        # Test creating a submission
        task_id = tasks[0]['id']
        submission_data = {
            "task_id": task_id,
            "submission_url": "https://github.com/testuser/sample-project",
            "notes": "This is a test submission"
        }
        
        response, error = self.make_request('POST', '/submissions', submission_data)
        if response and response.status_code == 200:
            submission = response.json()
            if 'id' in submission and submission.get('task_id') == task_id:
                self.log_test("POST /api/submissions - Create submission", True)
                
                # Test get my submissions
                response, error = self.make_request('GET', '/submissions/my')
                if response and response.status_code == 200:
                    my_submissions = response.json()
                    if isinstance(my_submissions, list) and len(my_submissions) > 0:
                        self.log_test("GET /api/submissions/my - Get my submissions", True)
                    else:
                        self.log_test("GET /api/submissions/my - Get my submissions", False, "Empty or invalid submissions list")
                else:
                    self.log_test("GET /api/submissions/my - Get my submissions", False, error or f"Status: {response.status_code if response else 'No response'}")
            else:
                self.log_test("POST /api/submissions - Create submission", False, "Invalid submission response")
        else:
            self.log_test("POST /api/submissions - Create submission", False, error or f"Status: {response.status_code if response else 'No response'}")

    def test_error_handling(self):
        """Test error handling"""
        print("\n🚨 Testing Error Handling...")
        
        # Test invalid login
        invalid_login = {
            "email": "nonexistent@example.com",
            "password": "wrongpassword"
        }
        response, error = self.make_request('POST', '/auth/login', invalid_login)
        if response and response.status_code == 401:
            self.log_test("Error Handling - Invalid login returns 401", True)
        else:
            self.log_test("Error Handling - Invalid login returns 401", False, f"Expected 401, got {response.status_code if response else 'No response'}")

        # Test duplicate registration
        if self.user_data:
            duplicate_user = {
                "name": "Duplicate User",
                "email": self.user_data['email'],  # Same email
                "password": "password123",
                "college": "Test College",
                "phone": "+91 9876543210"
            }
            response, error = self.make_request('POST', '/auth/register', duplicate_user)
            if response and response.status_code == 400:
                self.log_test("Error Handling - Duplicate email returns 400", True)
            else:
                self.log_test("Error Handling - Duplicate email returns 400", False, f"Expected 400, got {response.status_code if response else 'No response'}")

        # Test invalid task ID
        response, error = self.make_request('GET', '/tasks/nonexistent-task-id')
        if response and response.status_code == 404:
            self.log_test("Error Handling - Invalid task ID returns 404", True)
        else:
            self.log_test("Error Handling - Invalid task ID returns 404", False, f"Expected 404, got {response.status_code if response else 'No response'}")

    def run_all_tests(self):
        """Run all tests in sequence"""
        print("🚀 Starting Dhandhathon Backend API Tests...")
        print(f"📡 Testing API at: {API_BASE}")
        
        # Run tests in logical order
        self.test_health_endpoints()
        self.test_seed_data()
        
        # Authentication tests
        if self.test_user_registration():
            self.test_user_login()
            self.test_get_current_user()
        
        # Data endpoints
        tasks = self.test_tasks_endpoints()
        rewards = self.test_rewards_endpoints()
        
        # Submission tests (requires authentication)
        if self.token:
            self.test_submissions_endpoints(tasks)
        
        # Error handling
        self.test_error_handling()
        
        # Summary
        print(f"\n📊 Test Summary:")
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed / self.tests_run * 100):.1f}%")
        
        # Detailed results
        print(f"\n📋 Detailed Results:")
        for result in self.test_results:
            status = "✅" if result['success'] else "❌"
            print(f"{status} {result['name']}")
            if not result['success'] and result['details']:
                print(f"   └─ {result['details']}")
        
        return self.tests_passed == self.tests_run

def main():
    """Main test runner"""
    tester = DhandhathonAPITester()
    success = tester.run_all_tests()
    
    return 0 if success else 1

if __name__ == "__main__":
    exit_code = main()
    print(f"\n🏁 Tests completed with exit code: {exit_code}")
    sys.exit(exit_code)