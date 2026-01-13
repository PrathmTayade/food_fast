import { Account, Avatars, Client, Databases, ID, Query } from 'react-native-appwrite';
import { MenuItem, Category, User } from '@/types';
import { dummyCategories, dummyMenu } from './data';

// Configure these with your Appwrite project credentials
const config = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1',
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || '',
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || '',
  categoriesTableId: process.env.EXPO_PUBLIC_APPWRITE_CATEGORIES_TABLE_ID || '',
  menuTableId: process.env.EXPO_PUBLIC_APPWRITE_MENU_TABLE_ID || '',
};

// Check if Appwrite Auth is configured
const isAuthConfigured = Boolean(config.projectId);

const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId || 'placeholder');

const account = new Account(client);
const avatars = new Avatars(client);
const databases = new Databases(client);

export async function createUser(email: string, password: string, name: string): Promise<User> {
  try {
    const newAccount = await account.create(ID.unique(), email, password, name);

    if (!newAccount) throw new Error('Failed to create account');

    const avatarUrl = avatars.getInitials(name);

    await signIn(email, password);

    // Store additional user preferences
    await account.updatePrefs({
      avatar: avatarUrl.toString(),
    });

    return {
      $id: newAccount.$id,
      name: newAccount.name,
      email: newAccount.email,
      avatar: avatarUrl.toString(),
    };
  } catch (error: any) {
    console.error('Error creating user:', error);
    throw new Error(error.message || 'Failed to create user');
  }
}

export async function signIn(email: string, password: string): Promise<any> {
  try {
    const session = await account.createEmailPasswordSession(email, password);
    return session;
  } catch (error: any) {
    console.error('Error signing in:', error);
    throw new Error(error.message || 'Failed to sign in');
  }
}

export async function signOut(): Promise<void> {
  try {
    await account.deleteSession('current');
  } catch (error: any) {
    console.error('Error signing out:', error);
    throw new Error(error.message || 'Failed to sign out');
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const currentAccount = await account.get();

    if (!currentAccount) return null;

    // Get user preferences for additional data
    const prefs = currentAccount.prefs || {};

    return {
      $id: currentAccount.$id,
      name: currentAccount.name,
      email: currentAccount.email,
      avatar: prefs.avatar || avatars.getInitials(currentAccount.name).toString(),
      phone: currentAccount.phone || prefs.phone,
      address: prefs.address,
    };
  } catch (error: any) {
    // User is not logged in (guest) - this is expected, not an error
    if (error?.code === 401 || error?.type === 'general_unauthorized_scope') {
      return null;
    }
    console.error('Error getting current user:', error);
    return null;
  }
}

// Update user profile (stored in account.prefs)
export async function updateUserProfile(data: { phone?: string; address?: string }): Promise<void> {
  try {
    const currentPrefs = (await account.get()).prefs || {};
    await account.updatePrefs({
      ...currentPrefs,
      ...data,
    });
  } catch (error: any) {
    console.error('Error updating profile:', error);
    throw new Error(error.message || 'Failed to update profile');
  }
}

export async function getCategories(): Promise<Category[]> {
  // Return dummy data if database is not configured
  if (!config.databaseId || !config.categoriesTableId) {
    return dummyCategories;
  }

  try {
    const result = await databases.listDocuments<Category>(
      config.databaseId,
      config.categoriesTableId
    );

    return result.documents;
  } catch (error) {
    console.error('Error getting categories:', error);
    return dummyCategories; // Fallback to dummy data
  }
}

export async function getMenu(filter?: string, query?: string): Promise<MenuItem[]> {
  // Return dummy data if database is not configured
  if (!config.databaseId || !config.menuTableId) {
    let filteredMenu = [...dummyMenu];

    if (filter && filter !== 'All') {
      filteredMenu = filteredMenu.filter((item) => {
        const categoryName = typeof item.category === 'string' ? item.category : item.category.name;
        return categoryName === filter;
      });
    }

    if (query) {
      filteredMenu = filteredMenu.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    return filteredMenu;
  }

  try {
    const queries: string[] = [Query.limit(100)];

    if (filter && filter !== 'All') {
      queries.push(Query.equal('category', filter));
    }

    if (query) {
      queries.push(Query.search('name', query));
    }

    const result = await databases.listDocuments<MenuItem>(
      config.databaseId,
      config.menuTableId,
      queries
    );

    return result.documents;
  } catch (error) {
    console.error('Error getting menu:', error);
    return dummyMenu; // Fallback to dummy data
  }
}

export async function getMenuItem(id: string): Promise<MenuItem | null> {
  // Return dummy data if database is not configured
  if (!config.databaseId || !config.menuTableId) {
    const item = dummyMenu.find((m) => m.$id === id);
    return item || null;
  }

  try {
    const result = await databases.getDocument<MenuItem>(config.databaseId, config.menuTableId, id);

    return result;
  } catch (error) {
    console.error('Error getting menu item:', error);
    // Try to find in dummy data as fallback
    const item = dummyMenu.find((m) => m.$id === id);
    return item || null;
  }
}
