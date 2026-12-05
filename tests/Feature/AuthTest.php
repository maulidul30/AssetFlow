<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use App\Models\User;
use App\Models\Category;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_login_with_valid_credentials(): void
    {
        User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'staff@test.com',
            'password' => 'password123',
        ]);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
            ])
            ->assertJsonStructure([
                'success',
                'message',
                'data' => [
                    'user',
                    'token',
                ],
            ]);
    }

    public function test_user_cannot_login_with_invalid_password(): void
    {
        User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'staff@test.com',
            'password' => 'wrongpassword',
        ]);

        $response->assertStatus(401)
            ->assertJson([
                'success' => false,
                'message' => 'Email atau password salah',
            ]);
    }

    public function test_authenticated_user_can_access_user_endpoint(): void
    {
        $user = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->getJson('/api/user');

        $response->assertStatus(200)
            ->assertJson([
                'id' => $user->id,
                'name' => 'Test Staff',
                'email' => 'staff@test.com',
                'role' => 'staff',
            ]);
    }

    public function test_guest_cannot_access_user_endpoint(): void
    {
        $response = $this->getJson('/api/user');

        $response->assertStatus(401)
            ->assertJson([
                'message' => 'Unauthenticated.',
            ]);
    }

    public function test_staff_cannot_create_category(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/categories', [
                'name' => 'Elektronik',
            ]);

        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'message' => 'Akses hanya untuk Admin',
            ]);

        $this->assertDatabaseMissing('categories', [
            'name' => 'Elektronik',
        ]);
    }

    public function test_admin_can_create_category(): void
    {
        $admin = User::create([
            'name' => 'Test Admin',
            'email' => 'admin@test.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
        ]);

        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/categories', [
                'name' => 'Elektronik',
            ]);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'message' => 'Kategori berhasil ditambahkan',
            ]);

        $this->assertDatabaseHas('categories', [
            'name' => 'Elektronik',
        ]);
    }

    public function test_category_creation_requires_name(): void
    {
        $admin = User::create([
            'name' => 'Test Admin',
            'email' => 'admin@test.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
        ]);

        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/categories', []);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name']);

        $this->assertDatabaseCount('categories', 0);
    }

    public function test_category_name_must_be_unique(): void
    {
        $admin = User::create([
            'name' => 'Test Admin',
            'email' => 'admin@test.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
        ]);

        Category::create([
            'name' => 'Elektronik',
        ]);

        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/categories', [
                'name' => 'Elektronik',
            ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['name']);

        $this->assertDatabaseCount('categories', 1);
    }

    public function test_staff_cannot_create_asset(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/assets', [
                'asset_code' => 'AST-TEST',
                'name' => 'Laptop Test',
                'condition' => 'good',
                'status' => 'available',
                'category_id' => 1,
            ]);

        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'message' => 'Akses hanya untuk Admin',
            ]);

        $this->assertDatabaseMissing('assets', [
            'asset_code' => 'AST-TEST',
        ]);
    }

    public function test_staff_cannot_access_audit_logs(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->getJson('/api/audit-logs');

        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'message' => 'Akses hanya untuk Admin',
            ]);
    }

    public function test_staff_cannot_view_another_users_borrowing(): void
    {
        $staff1 = User::create([
            'name' => 'Staff One',
            'email' => 'staff1@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $staff2 = User::create([
            'name' => 'Staff Two',
            'email' => 'staff2@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-TEST',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'available',
            'category_id' => $category->id,
        ]);

        $borrowing = $staff1->borrowings()->create([
            'asset_id' => $asset->id,
            'due_date' => now()->addDays(7),
            'status' => 'pending',
        ]);

        $token = $staff2->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->getJson('/api/borrowings/' . $borrowing->id);

        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'message' => 'Anda tidak memiliki akses ke data peminjaman ini',
            ]);
    }

    public function test_staff_can_only_see_their_own_borrowings(): void
    {
        $staff1 = User::create([
            'name' => 'Staff One',
            'email' => 'staff1@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $staff2 = User::create([
            'name' => 'Staff Two',
            'email' => 'staff2@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-TEST',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'available',
            'category_id' => $category->id,
        ]);

        $borrowing1 = $staff1->borrowings()->create([
            'asset_id' => $asset->id,
            'due_date' => now()->addDays(7),
            'status' => 'pending',
        ]);

        $borrowing2 = $staff2->borrowings()->create([
            'asset_id' => $asset->id,
            'due_date' => now()->addDays(7),
            'status' => 'pending',
        ]);

        $token = $staff1->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->getJson('/api/borrowings');

        $response->assertStatus(200)
            ->assertJsonCount(1, 'data')
            ->assertJsonFragment([
                'id' => $borrowing1->id,
            ])
            ->assertJsonMissing([
                'id' => $borrowing2->id,
            ]);
    }

    public function test_admin_cannot_create_asset_with_invalid_category(): void
    {
        $admin = User::create([
            'name' => 'Test Admin',
            'email' => 'admin@test.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
        ]);

        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/assets', [
                'asset_code' => 'AST-TEST',
                'name' => 'Laptop Test',
                'condition' => 'good',
                'category_id' => 999,
            ]);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['category_id']);

        $this->assertDatabaseMissing('assets', [
            'asset_code' => 'AST-TEST',
        ]);
    }

    public function test_staff_cannot_borrow_unavailable_asset(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-TEST',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'borrowed',
            'category_id' => $category->id,
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/borrowings', [
                'asset_id' => $asset->id,
                'due_date' => now()->addDays(7)->toDateString(),
            ]);

        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
                'message' => 'Aset tidak tersedia untuk dipinjam',
            ]);

        $this->assertDatabaseCount('borrowings', 0);
    }

    public function test_staff_can_create_borrowing_request(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff-success@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-SUCCESS',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'available',
            'category_id' => $category->id,
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->postJson('/api/borrowings', [
                'asset_id' => $asset->id,
                'due_date' => now()->addDays(7)->toDateString(),
            ]);

        $response->assertStatus(201)
            ->assertJson([
                'success' => true,
                'message' => 'Permintaan peminjaman berhasil diajukan',
            ]);

        $this->assertDatabaseHas('borrowings', [
            'user_id' => $staff->id,
            'asset_id' => $asset->id,
            'status' => 'pending',
        ]);
    }

    public function test_staff_cannot_approve_borrowing(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-TEST',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'available',
            'category_id' => $category->id,
        ]);

        $borrowing = $staff->borrowings()->create([
            'asset_id' => $asset->id,
            'due_date' => now()->addDays(7),
            'status' => 'pending',
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson('/api/borrowings/' . $borrowing->id . '/approve');

        $response->assertStatus(403)
            ->assertJson([
                'success' => false,
                'message' => 'Akses hanya untuk Admin',
            ]);

        $this->assertDatabaseHas('borrowings', [
            'id' => $borrowing->id,
            'status' => 'pending',
        ]);

        $this->assertDatabaseHas('assets', [
            'id' => $asset->id,
            'status' => 'available',
        ]);
    }

    public function test_staff_cannot_request_return_for_pending_borrowing(): void
    {
        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-TEST',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'available',
            'category_id' => $category->id,
        ]);

        $borrowing = $staff->borrowings()->create([
            'asset_id' => $asset->id,
            'due_date' => now()->addDays(7),
            'status' => 'pending',
        ]);

        $token = $staff->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson('/api/borrowings/' . $borrowing->id . '/return');

        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
                'message' => 'Peminjaman tidak dapat diajukan untuk pengembalian',
            ]);

        $this->assertDatabaseHas('borrowings', [
            'id' => $borrowing->id,
            'status' => 'pending',
        ]);
    }

    public function test_admin_cannot_confirm_return_before_return_request(): void
    {
        $admin = User::create([
            'name' => 'Test Admin',
            'email' => 'admin@test.com',
            'password' => bcrypt('password123'),
            'role' => 'admin',
        ]);

        $staff = User::create([
            'name' => 'Test Staff',
            'email' => 'staff@test.com',
            'password' => bcrypt('password123'),
            'role' => 'staff',
        ]);

        $category = Category::create([
            'name' => 'Elektronik',
        ]);

        $asset = \App\Models\Asset::create([
            'asset_code' => 'AST-TEST',
            'name' => 'Laptop Test',
            'condition' => 'good',
            'status' => 'borrowed',
            'category_id' => $category->id,
        ]);

        $borrowing = $staff->borrowings()->create([
            'asset_id' => $asset->id,
            'due_date' => now()->addDays(7),
            'status' => 'borrowed',
        ]);

        $token = $admin->createToken('auth_token')->plainTextToken;

        $response = $this->withToken($token)
            ->patchJson('/api/borrowings/' . $borrowing->id . '/confirm-return');

        $response->assertStatus(422)
            ->assertJson([
                'success' => false,
                'message' => 'Pengembalian tidak dapat dikonfirmasi',
            ]);

        $this->assertDatabaseHas('borrowings', [
            'id' => $borrowing->id,
            'status' => 'borrowed',
        ]);

        $this->assertDatabaseHas('assets', [
            'id' => $asset->id,
            'status' => 'borrowed',
        ]);
    }

    public function test_registration_cannot_create_admin_account(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Attacker',
            'email' => 'attacker@test.com',
            'password' => 'password123',
            'role' => 'admin',
        ]);

        $response->assertStatus(201)
            ->assertJsonPath('data.user.role', 'staff');

        $this->assertDatabaseHas('users', [
            'email' => 'attacker@test.com',
            'role' => 'staff',
        ]);
    }
}
