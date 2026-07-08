#!/usr/bin/env python3
"""
Comprehensive Backend API Test Suite for DigitalHub
Tests all public and admin endpoints
"""

import requests
import json
import sys
from typing import Dict, Any, Optional

# Backend URL from frontend/.env
BASE_URL = "https://digital-hub-168.preview.emergentagent.com/api"

# Admin credentials
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "admin123"

# Test results tracking
test_results = {
    "passed": [],
    "failed": [],
    "total": 0
}

def log_test(test_name: str, passed: bool, details: str = ""):
    """Log test result"""
    test_results["total"] += 1
    if passed:
        test_results["passed"].append(test_name)
        print(f"✅ PASS: {test_name}")
        if details:
            print(f"   {details}")
    else:
        test_results["failed"].append(test_name)
        print(f"❌ FAIL: {test_name}")
        if details:
            print(f"   {details}")
    print()

def test_health_check():
    """Test 1: GET /api/ - health check"""
    try:
        response = requests.get(f"{BASE_URL}/", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "DigitalHub API" and data.get("status") == "ok":
                log_test("Health Check", True, f"Response: {data}")
                return True
            else:
                log_test("Health Check", False, f"Unexpected response: {data}")
                return False
        else:
            log_test("Health Check", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("Health Check", False, f"Exception: {str(e)}")
        return False

def test_list_pages():
    """Test 2: GET /api/pages - list all legal pages"""
    try:
        response = requests.get(f"{BASE_URL}/pages", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list) and len(data) >= 5:
                slugs = [p.get("slug") for p in data]
                expected = ["privacy", "terms", "refund", "shipping", "contact"]
                if all(s in slugs for s in expected):
                    log_test("List Pages", True, f"Found {len(data)} pages: {slugs}")
                    return True
                else:
                    log_test("List Pages", False, f"Missing expected pages. Found: {slugs}")
                    return False
            else:
                log_test("List Pages", False, f"Expected list with 5+ pages, got: {data}")
                return False
        else:
            log_test("List Pages", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("List Pages", False, f"Exception: {str(e)}")
        return False

def test_get_page(slug: str, test_name: str):
    """Test 3-7: GET /api/pages/{slug} - get specific page"""
    try:
        response = requests.get(f"{BASE_URL}/pages/{slug}", timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("slug") == slug and "content" in data and "title" in data:
                log_test(test_name, True, f"Retrieved {slug} page with title: {data.get('title')}")
                return True, data
            else:
                log_test(test_name, False, f"Invalid page structure: {data}")
                return False, None
        else:
            log_test(test_name, False, f"Status: {response.status_code}, Body: {response.text}")
            return False, None
    except Exception as e:
        log_test(test_name, False, f"Exception: {str(e)}")
        return False, None

def test_get_nonexistent_page():
    """Test 8: GET /api/pages/nonexistent - should return 404"""
    try:
        response = requests.get(f"{BASE_URL}/pages/nonexistent", timeout=10)
        if response.status_code == 404:
            log_test("Get Nonexistent Page (404)", True, f"Correctly returned 404")
            return True
        else:
            log_test("Get Nonexistent Page (404)", False, f"Expected 404, got {response.status_code}")
            return False
    except Exception as e:
        log_test("Get Nonexistent Page (404)", False, f"Exception: {str(e)}")
        return False

def test_submit_contact():
    """Test 9: POST /api/contact - submit contact form"""
    try:
        payload = {
            "name": "Test User",
            "email": "test@example.com",
            "subject": "Test Subject",
            "message": "This is a test message from automated testing"
        }
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("success") and "id" in data:
                log_test("Submit Contact Form", True, f"Contact submitted with ID: {data.get('id')}")
                return True, data.get("id")
            else:
                log_test("Submit Contact Form", False, f"Unexpected response: {data}")
                return False, None
        else:
            log_test("Submit Contact Form", False, f"Status: {response.status_code}, Body: {response.text}")
            return False, None
    except Exception as e:
        log_test("Submit Contact Form", False, f"Exception: {str(e)}")
        return False, None

def test_create_purchase():
    """Test 10: POST /api/purchases - create a purchase"""
    try:
        payload = {
            "name": "Test Buyer",
            "email": "buyer@example.com",
            "phone": "+919999999999",
            "amount": 299
        }
        response = requests.post(f"{BASE_URL}/purchases", json=payload, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("success") and "order_id" in data:
                log_test("Create Purchase", True, f"Purchase created with order_id: {data.get('order_id')}")
                return True, data.get("order_id")
            else:
                log_test("Create Purchase", False, f"Unexpected response: {data}")
                return False, None
        else:
            log_test("Create Purchase", False, f"Status: {response.status_code}, Body: {response.text}")
            return False, None
    except Exception as e:
        log_test("Create Purchase", False, f"Exception: {str(e)}")
        return False, None

def test_admin_login_success():
    """Test 11: POST /api/admin/login - successful login"""
    try:
        payload = {
            "username": ADMIN_USERNAME,
            "password": ADMIN_PASSWORD
        }
        response = requests.post(f"{BASE_URL}/admin/login", json=payload, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if "token" in data and data.get("username") == ADMIN_USERNAME:
                log_test("Admin Login (Success)", True, f"Token received for user: {data.get('username')}")
                return True, data.get("token")
            else:
                log_test("Admin Login (Success)", False, f"Unexpected response: {data}")
                return False, None
        else:
            log_test("Admin Login (Success)", False, f"Status: {response.status_code}, Body: {response.text}")
            return False, None
    except Exception as e:
        log_test("Admin Login (Success)", False, f"Exception: {str(e)}")
        return False, None

def test_admin_login_failure():
    """Test 12: POST /api/admin/login - failed login with wrong credentials"""
    try:
        payload = {
            "username": "admin",
            "password": "wrongpassword"
        }
        response = requests.post(f"{BASE_URL}/admin/login", json=payload, timeout=10)
        if response.status_code == 401:
            log_test("Admin Login (Wrong Credentials)", True, f"Correctly returned 401")
            return True
        else:
            log_test("Admin Login (Wrong Credentials)", False, f"Expected 401, got {response.status_code}")
            return False
    except Exception as e:
        log_test("Admin Login (Wrong Credentials)", False, f"Exception: {str(e)}")
        return False

def test_admin_me_with_token(token: str):
    """Test 13: GET /api/admin/me - with valid token"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/admin/me", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("username") == ADMIN_USERNAME:
                log_test("Admin Me (With Token)", True, f"Verified user: {data.get('username')}")
                return True
            else:
                log_test("Admin Me (With Token)", False, f"Unexpected response: {data}")
                return False
        else:
            log_test("Admin Me (With Token)", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("Admin Me (With Token)", False, f"Exception: {str(e)}")
        return False

def test_admin_me_without_token():
    """Test 13b: GET /api/admin/me - without token (should return 401)"""
    try:
        response = requests.get(f"{BASE_URL}/admin/me", timeout=10)
        if response.status_code == 401:
            log_test("Admin Me (Without Token)", True, f"Correctly returned 401")
            return True
        else:
            log_test("Admin Me (Without Token)", False, f"Expected 401, got {response.status_code}")
            return False
    except Exception as e:
        log_test("Admin Me (Without Token)", False, f"Exception: {str(e)}")
        return False

def test_update_page(token: str):
    """Test 14: PUT /api/admin/pages/privacy - update page content"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        payload = {
            "content": "# Updated Privacy Policy\n\nThis is updated content from automated testing."
        }
        response = requests.put(f"{BASE_URL}/admin/pages/privacy", json=payload, headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("slug") == "privacy" and "Updated Privacy" in data.get("content", ""):
                log_test("Update Page (Privacy)", True, f"Page updated successfully")
                # Verify the update by fetching the page
                verify_response = requests.get(f"{BASE_URL}/pages/privacy", timeout=10)
                if verify_response.status_code == 200:
                    verify_data = verify_response.json()
                    if "Updated Privacy" in verify_data.get("content", ""):
                        print("   ✓ Verified: GET /api/pages/privacy returns updated content")
                        return True
                    else:
                        print("   ⚠ Warning: Update succeeded but GET returned old content")
                        return True
                return True
            else:
                log_test("Update Page (Privacy)", False, f"Unexpected response: {data}")
                return False
        else:
            log_test("Update Page (Privacy)", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("Update Page (Privacy)", False, f"Exception: {str(e)}")
        return False

def test_list_contacts(token: str):
    """Test 15: GET /api/admin/contacts - list all contacts"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/admin/contacts", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                log_test("List Contacts", True, f"Retrieved {len(data)} contacts")
                return True, data
            else:
                log_test("List Contacts", False, f"Expected list, got: {data}")
                return False, []
        else:
            log_test("List Contacts", False, f"Status: {response.status_code}, Body: {response.text}")
            return False, []
    except Exception as e:
        log_test("List Contacts", False, f"Exception: {str(e)}")
        return False, []

def test_list_purchases(token: str):
    """Test 16: GET /api/admin/purchases - list all purchases"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/admin/purchases", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if isinstance(data, list):
                log_test("List Purchases", True, f"Retrieved {len(data)} purchases")
                return True, data
            else:
                log_test("List Purchases", False, f"Expected list, got: {data}")
                return False, []
        else:
            log_test("List Purchases", False, f"Status: {response.status_code}, Body: {response.text}")
            return False, []
    except Exception as e:
        log_test("List Purchases", False, f"Exception: {str(e)}")
        return False, []

def test_admin_stats(token: str):
    """Test 17: GET /api/admin/stats - get admin statistics"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.get(f"{BASE_URL}/admin/stats", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            required_keys = ["total_purchases", "total_revenue", "total_contacts", "new_contacts"]
            if all(key in data for key in required_keys):
                log_test("Admin Stats", True, f"Stats: {data}")
                return True
            else:
                log_test("Admin Stats", False, f"Missing required keys. Got: {data}")
                return False
        else:
            log_test("Admin Stats", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("Admin Stats", False, f"Exception: {str(e)}")
        return False

def test_update_contact_status(token: str, contact_id: str):
    """Test 18: PATCH /api/admin/contacts/{contact_id}?status=read"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.patch(f"{BASE_URL}/admin/contacts/{contact_id}?status=read", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("success"):
                log_test("Update Contact Status", True, f"Contact {contact_id} marked as read")
                return True
            else:
                log_test("Update Contact Status", False, f"Unexpected response: {data}")
                return False
        else:
            log_test("Update Contact Status", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("Update Contact Status", False, f"Exception: {str(e)}")
        return False

def test_delete_contact(token: str, contact_id: str):
    """Test 19: DELETE /api/admin/contacts/{contact_id}"""
    try:
        headers = {"Authorization": f"Bearer {token}"}
        response = requests.delete(f"{BASE_URL}/admin/contacts/{contact_id}", headers=headers, timeout=10)
        if response.status_code == 200:
            data = response.json()
            if data.get("success"):
                log_test("Delete Contact", True, f"Contact {contact_id} deleted successfully")
                return True
            else:
                log_test("Delete Contact", False, f"Unexpected response: {data}")
                return False
        else:
            log_test("Delete Contact", False, f"Status: {response.status_code}, Body: {response.text}")
            return False
    except Exception as e:
        log_test("Delete Contact", False, f"Exception: {str(e)}")
        return False

def main():
    """Run all backend tests"""
    print("=" * 80)
    print("DigitalHub Backend API Test Suite")
    print("=" * 80)
    print(f"Testing backend at: {BASE_URL}")
    print("=" * 80)
    print()

    # PUBLIC ENDPOINTS
    print("=" * 80)
    print("TESTING PUBLIC ENDPOINTS")
    print("=" * 80)
    print()

    # Test 1: Health check
    test_health_check()

    # Test 2: List pages
    test_list_pages()

    # Test 3-7: Get individual pages
    test_get_page("privacy", "Get Privacy Policy Page")
    test_get_page("terms", "Get Terms & Conditions Page")
    test_get_page("refund", "Get Refund Policy Page")
    test_get_page("shipping", "Get Shipping Policy Page")
    test_get_page("contact", "Get Contact Info Page")

    # Test 8: Get nonexistent page
    test_get_nonexistent_page()

    # Test 9: Submit contact form
    contact_success, contact_id = test_submit_contact()

    # Test 10: Create purchase
    purchase_success, order_id = test_create_purchase()

    # ADMIN ENDPOINTS
    print("=" * 80)
    print("TESTING ADMIN ENDPOINTS")
    print("=" * 80)
    print()

    # Test 11: Admin login (success)
    login_success, token = test_admin_login_success()

    # Test 12: Admin login (failure)
    test_admin_login_failure()

    if not login_success or not token:
        print("\n❌ CRITICAL: Admin login failed. Cannot proceed with admin endpoint tests.")
        print_summary()
        sys.exit(1)

    # Test 13: Admin me (with token)
    test_admin_me_with_token(token)

    # Test 13b: Admin me (without token)
    test_admin_me_without_token()

    # Test 14: Update page
    test_update_page(token)

    # Test 15: List contacts
    contacts_success, contacts = test_list_contacts(token)

    # Test 16: List purchases
    purchases_success, purchases = test_list_purchases(token)

    # Test 17: Admin stats
    test_admin_stats(token)

    # Test 18 & 19: Update and delete contact (if we have a contact)
    if contact_success and contact_id:
        test_update_contact_status(token, contact_id)
        test_delete_contact(token, contact_id)
    else:
        # Try with first contact from list
        if contacts_success and len(contacts) > 0:
            test_contact_id = contacts[0].get("id")
            if test_contact_id:
                test_update_contact_status(token, test_contact_id)
                # Don't delete the first one, create a new one for deletion
                print("   Note: Skipping delete test to preserve existing contact")

    print_summary()

def print_summary():
    """Print test summary"""
    print()
    print("=" * 80)
    print("TEST SUMMARY")
    print("=" * 80)
    print(f"Total Tests: {test_results['total']}")
    print(f"Passed: {len(test_results['passed'])} ✅")
    print(f"Failed: {len(test_results['failed'])} ❌")
    print()

    if test_results['failed']:
        print("FAILED TESTS:")
        for test in test_results['failed']:
            print(f"  ❌ {test}")
        print()
        sys.exit(1)
    else:
        print("🎉 ALL TESTS PASSED!")
        sys.exit(0)

if __name__ == "__main__":
    main()
