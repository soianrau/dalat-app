#!/bin/bash
# =============================================================
# DaLat App - WSL Setup Script
# Cài đặt PostgreSQL, Redis, và khởi tạo database trên WSL
# =============================================================
set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

print_step() {
    echo -e "\n${GREEN}▶ $1${NC}"
}

print_warn() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_error() {
    echo -e "${RED}✖ $1${NC}"
}

# ---------------------------
# 1. Cài PostgreSQL
# ---------------------------
print_step "Cài đặt PostgreSQL..."
if command -v psql &> /dev/null; then
    echo "PostgreSQL đã được cài rồi: $(psql --version)"
else
    sudo apt-get update -y
    sudo apt-get install -y postgresql postgresql-contrib
    echo "PostgreSQL đã cài xong."
fi

# ---------------------------
# 2. Cài Redis
# ---------------------------
print_step "Cài đặt Redis..."
if command -v redis-server &> /dev/null; then
    echo "Redis đã được cài rồi: $(redis-server --version)"
else
    sudo apt-get install -y redis-server
    echo "Redis đã cài xong."
fi

# ---------------------------
# 3. Khởi động services
# ---------------------------
print_step "Khởi động PostgreSQL..."
sudo service postgresql start || true

print_step "Khởi động Redis..."
sudo service redis-server start || true

# ---------------------------
# 4. Tạo user & database PostgreSQL
# ---------------------------
print_step "Tạo database dalat_app..."

# Tạo user postgres nếu chưa có password, set password = postgres
sudo -u postgres psql -tc "SELECT 1 FROM pg_roles WHERE rolname='postgres'" | grep -q 1 || true
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';" 2>/dev/null || true

# Tạo database nếu chưa tồn tại
if sudo -u postgres psql -lqt | cut -d \| -f 1 | grep -qw dalat_app; then
    echo "Database dalat_app đã tồn tại."
else
    sudo -u postgres createdb dalat_app
    echo "Database dalat_app đã được tạo."
fi

# ---------------------------
# 5. Verify
# ---------------------------
print_step "Kiểm tra kết nối..."

echo -n "PostgreSQL: "
if sudo -u postgres psql -d dalat_app -c "SELECT 1;" &>/dev/null; then
    echo -e "${GREEN}OK${NC}"
else
    echo -e "${RED}FAILED${NC}"
fi

echo -n "Redis: "
if redis-cli ping 2>/dev/null | grep -q PONG; then
    echo -e "${GREEN}OK${NC}"
else
    echo -e "${RED}FAILED${NC}"
fi

echo ""
echo -e "${GREEN}============================================${NC}"
echo -e "${GREEN}  Setup hoàn tất! Tiếp theo:${NC}"
echo -e "${GREEN}============================================${NC}"
echo ""
echo "  1. cd /mnt/c/Users/iamp/Documents/dalat-app-master/server"
echo "  2. npm install"
echo "  3. npm run migrate"
echo "  4. npm run seed"
echo "  5. npm run dev"
echo ""
echo "  Dashboard (terminal mới):"
echo "  1. cd /mnt/c/Users/iamp/Documents/dalat-app-master/dashboard"
echo "  2. npm install"
echo "  3. npm run dev"
echo ""
