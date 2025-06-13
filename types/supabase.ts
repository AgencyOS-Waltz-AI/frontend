export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          operationName?: string
          query?: string
          variables?: Json
          extensions?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      _prisma_migrations: {
        Row: {
          applied_steps_count: number
          checksum: string
          finished_at: string | null
          id: string
          logs: string | null
          migration_name: string
          rolled_back_at: string | null
          started_at: string
        }
        Insert: {
          applied_steps_count?: number
          checksum: string
          finished_at?: string | null
          id: string
          logs?: string | null
          migration_name: string
          rolled_back_at?: string | null
          started_at?: string
        }
        Update: {
          applied_steps_count?: number
          checksum?: string
          finished_at?: string | null
          id?: string
          logs?: string | null
          migration_name?: string
          rolled_back_at?: string | null
          started_at?: string
        }
        Relationships: []
      }
      Admin: {
        Row: {
          adminId: string
          createdAt: string
          deletedAt: string | null
          email: string
          firstName: string
          lastName: string
          password: string
          roleId: string
          settings: Json
          status: boolean
          updatedAt: string | null
        }
        Insert: {
          adminId: string
          createdAt?: string
          deletedAt?: string | null
          email: string
          firstName: string
          lastName: string
          password: string
          roleId: string
          settings: Json
          status: boolean
          updatedAt?: string | null
        }
        Update: {
          adminId?: string
          createdAt?: string
          deletedAt?: string | null
          email?: string
          firstName?: string
          lastName?: string
          password?: string
          roleId?: string
          settings?: Json
          status?: boolean
          updatedAt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'Admin_roleId_fkey'
            columns: ['roleId']
            isOneToOne: false
            referencedRelation: 'Role'
            referencedColumns: ['roleId']
          }
        ]
      }
      Asset: {
        Row: {
          assetId: string
          createdAt: string
          deletedAt: string | null
          fileName: string
          filePath: string
          mediaType: Database['public']['Enums']['MediaType']
          status: boolean
          supbaseS3ProxyURL: string | null
          updatedAt: string | null
        }
        Insert: {
          assetId: string
          createdAt?: string
          deletedAt?: string | null
          fileName: string
          filePath: string
          mediaType: Database['public']['Enums']['MediaType']
          status: boolean
          supbaseS3ProxyURL?: string | null
          updatedAt?: string | null
        }
        Update: {
          assetId?: string
          createdAt?: string
          deletedAt?: string | null
          fileName?: string
          filePath?: string
          mediaType?: Database['public']['Enums']['MediaType']
          status?: boolean
          supbaseS3ProxyURL?: string | null
          updatedAt?: string | null
        }
        Relationships: []
      }
      Campaign: {
        Row: {
          campaignId: string
          campaignName: string
          campaignType: Database['public']['Enums']['CampaignType']
          channels: Json
          createdAt: string
          deletedAt: string | null
          endDate: string
          startDate: string
          status: string
          targetAudience: Json
          totalBudget: number
          updatedAt: string | null
        }
        Insert: {
          campaignId: string
          campaignName: string
          campaignType: Database['public']['Enums']['CampaignType']
          channels: Json
          createdAt?: string
          deletedAt?: string | null
          endDate: string
          startDate: string
          status: string
          targetAudience: Json
          totalBudget: number
          updatedAt?: string | null
        }
        Update: {
          campaignId?: string
          campaignName?: string
          campaignType?: Database['public']['Enums']['CampaignType']
          channels?: Json
          createdAt?: string
          deletedAt?: string | null
          endDate?: string
          startDate?: string
          status?: string
          targetAudience?: Json
          totalBudget?: number
          updatedAt?: string | null
        }
        Relationships: []
      }
      DynamicPageVariant: {
        Row: {
          contentJson: Json
          createdAt: string
          deletedAt: string | null
          description: string
          dynamicPageVariantId: string
          dynamicVariantVersion: string
          landingPageVariantId: string
          matomoPageId: string | null
          name: string
          status: boolean
          trafficAllocation: number
          updatedAt: string | null
          utmParams: Json
        }
        Insert: {
          contentJson: Json
          createdAt?: string
          deletedAt?: string | null
          description: string
          dynamicPageVariantId: string
          dynamicVariantVersion: string
          landingPageVariantId: string
          matomoPageId?: string | null
          name: string
          status: boolean
          trafficAllocation: number
          updatedAt?: string | null
          utmParams: Json
        }
        Update: {
          contentJson?: Json
          createdAt?: string
          deletedAt?: string | null
          description?: string
          dynamicPageVariantId?: string
          dynamicVariantVersion?: string
          landingPageVariantId?: string
          matomoPageId?: string | null
          name?: string
          status?: boolean
          trafficAllocation?: number
          updatedAt?: string | null
          utmParams?: Json
        }
        Relationships: [
          {
            foreignKeyName: 'DynamicPageVariant_landingPageVariantId_fkey'
            columns: ['landingPageVariantId']
            isOneToOne: false
            referencedRelation: 'LandingPageVariant'
            referencedColumns: ['landingPageVariantId']
          }
        ]
      }
      FormSubmission: {
        Row: {
          createdAt: string
          deletedAt: string | null
          formData: Json
          formSubmissionId: string
          landingPageVariantId: string
          pageId: string
          sectionId: string
          submittedAt: string
          updatedAt: string | null
          userEmail: string
        }
        Insert: {
          createdAt?: string
          deletedAt?: string | null
          formData: Json
          formSubmissionId: string
          landingPageVariantId: string
          pageId: string
          sectionId: string
          submittedAt?: string
          updatedAt?: string | null
          userEmail: string
        }
        Update: {
          createdAt?: string
          deletedAt?: string | null
          formData?: Json
          formSubmissionId?: string
          landingPageVariantId?: string
          pageId?: string
          sectionId?: string
          submittedAt?: string
          updatedAt?: string | null
          userEmail?: string
        }
        Relationships: [
          {
            foreignKeyName: 'FormSubmission_landingPageVariantId_fkey'
            columns: ['landingPageVariantId']
            isOneToOne: false
            referencedRelation: 'LandingPageVariant'
            referencedColumns: ['landingPageVariantId']
          },
          {
            foreignKeyName: 'FormSubmission_pageId_fkey'
            columns: ['pageId']
            isOneToOne: false
            referencedRelation: 'Page'
            referencedColumns: ['pageId']
          },
          {
            foreignKeyName: 'FormSubmission_sectionId_fkey'
            columns: ['sectionId']
            isOneToOne: false
            referencedRelation: 'Section'
            referencedColumns: ['sectionId']
          }
        ]
      }
      LandingPage: {
        Row: {
          campaignId: string | null
          createdAt: string
          deletedAt: string | null
          landingPageId: string
          name: string
          status: boolean
          updatedAt: string | null
          url: string
          userId: string
        }
        Insert: {
          campaignId?: string | null
          createdAt?: string
          deletedAt?: string | null
          landingPageId: string
          name: string
          status: boolean
          updatedAt?: string | null
          url: string
          userId: string
        }
        Update: {
          campaignId?: string | null
          createdAt?: string
          deletedAt?: string | null
          landingPageId?: string
          name?: string
          status?: boolean
          updatedAt?: string | null
          url?: string
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: 'LandingPage_campaignId_fkey'
            columns: ['campaignId']
            isOneToOne: false
            referencedRelation: 'Campaign'
            referencedColumns: ['campaignId']
          },
          {
            foreignKeyName: 'LandingPage_userId_fkey'
            columns: ['userId']
            isOneToOne: false
            referencedRelation: 'User'
            referencedColumns: ['userId']
          }
        ]
      }
      LandingPageVariant: {
        Row: {
          campaignId: string
          contentJson: Json
          createdAt: string
          deletedAt: string | null
          deviceType: Database['public']['Enums']['DeviceType']
          displayPriority: number
          landingPageId: string
          landingPageVariantId: string
          matomoPageId: string
          published: boolean
          status: boolean
          trafficAllocation: number
          updatedAt: string | null
          url: string
          urlParams: Json
          variantCategory: Database['public']['Enums']['VariantCategory']
          variantDescription: string
          variantName: string
          variantVersion: string
        }
        Insert: {
          campaignId: string
          contentJson: Json
          createdAt?: string
          deletedAt?: string | null
          deviceType: Database['public']['Enums']['DeviceType']
          displayPriority: number
          landingPageId: string
          landingPageVariantId: string
          matomoPageId: string
          published: boolean
          status: boolean
          trafficAllocation: number
          updatedAt?: string | null
          url: string
          urlParams: Json
          variantCategory: Database['public']['Enums']['VariantCategory']
          variantDescription: string
          variantName: string
          variantVersion: string
        }
        Update: {
          campaignId?: string
          contentJson?: Json
          createdAt?: string
          deletedAt?: string | null
          deviceType?: Database['public']['Enums']['DeviceType']
          displayPriority?: number
          landingPageId?: string
          landingPageVariantId?: string
          matomoPageId?: string
          published?: boolean
          status?: boolean
          trafficAllocation?: number
          updatedAt?: string | null
          url?: string
          urlParams?: Json
          variantCategory?: Database['public']['Enums']['VariantCategory']
          variantDescription?: string
          variantName?: string
          variantVersion?: string
        }
        Relationships: [
          {
            foreignKeyName: 'LandingPageVariant_landingPageId_fkey'
            columns: ['landingPageId']
            isOneToOne: false
            referencedRelation: 'LandingPage'
            referencedColumns: ['landingPageId']
          }
        ]
      }
      Page: {
        Row: {
          contentJson: Json
          conversionGoal: boolean
          createdAt: string
          deletedAt: string | null
          lpVariantId: string
          pageDescription: string
          pageId: string
          pageName: string
          status: boolean
          updatedAt: string | null
        }
        Insert: {
          contentJson: Json
          conversionGoal: boolean
          createdAt?: string
          deletedAt?: string | null
          lpVariantId: string
          pageDescription: string
          pageId: string
          pageName: string
          status: boolean
          updatedAt?: string | null
        }
        Update: {
          contentJson?: Json
          conversionGoal?: boolean
          createdAt?: string
          deletedAt?: string | null
          lpVariantId?: string
          pageDescription?: string
          pageId?: string
          pageName?: string
          status?: boolean
          updatedAt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'Page_lpVariantId_fkey'
            columns: ['lpVariantId']
            isOneToOne: false
            referencedRelation: 'LandingPageVariant'
            referencedColumns: ['landingPageVariantId']
          }
        ]
      }
      PaymentTransaction: {
        Row: {
          amount: number
          createdAt: string
          currency: string
          deletedAt: string | null
          status: boolean
          subscriptionId: string
          transactionId: string
          updatedAt: string | null
          userId: string
        }
        Insert: {
          amount: number
          createdAt?: string
          currency: string
          deletedAt?: string | null
          status: boolean
          subscriptionId: string
          transactionId: string
          updatedAt?: string | null
          userId: string
        }
        Update: {
          amount?: number
          createdAt?: string
          currency?: string
          deletedAt?: string | null
          status?: boolean
          subscriptionId?: string
          transactionId?: string
          updatedAt?: string | null
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: 'PaymentTransaction_subscriptionId_fkey'
            columns: ['subscriptionId']
            isOneToOne: false
            referencedRelation: 'SubscriptionPlan'
            referencedColumns: ['subscriptionId']
          },
          {
            foreignKeyName: 'PaymentTransaction_userId_fkey'
            columns: ['userId']
            isOneToOne: false
            referencedRelation: 'User'
            referencedColumns: ['userId']
          }
        ]
      }
      Role: {
        Row: {
          createdAt: string
          deletedAt: string | null
          description: string
          roleId: string
          roleName: string
          updatedAt: string | null
        }
        Insert: {
          createdAt?: string
          deletedAt?: string | null
          description: string
          roleId: string
          roleName: string
          updatedAt?: string | null
        }
        Update: {
          createdAt?: string
          deletedAt?: string | null
          description?: string
          roleId?: string
          roleName?: string
          updatedAt?: string | null
        }
        Relationships: []
      }
      Section: {
        Row: {
          contentJson: Json
          createdAt: string
          deletedAt: string | null
          pageId: string
          sectionDescription: string
          sectionId: string
          sectionName: string
          status: boolean
          updatedAt: string | null
        }
        Insert: {
          contentJson: Json
          createdAt?: string
          deletedAt?: string | null
          pageId: string
          sectionDescription: string
          sectionId: string
          sectionName: string
          status: boolean
          updatedAt?: string | null
        }
        Update: {
          contentJson?: Json
          createdAt?: string
          deletedAt?: string | null
          pageId?: string
          sectionDescription?: string
          sectionId?: string
          sectionName?: string
          status?: boolean
          updatedAt?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'Section_pageId_fkey'
            columns: ['pageId']
            isOneToOne: false
            referencedRelation: 'Page'
            referencedColumns: ['pageId']
          }
        ]
      }
      SubscriptionPlan: {
        Row: {
          annualCost: number
          createdAt: string
          deletedAt: string | null
          description: string
          features: string[] | null
          monthlyCost: number
          planName: string
          status: boolean
          subscriptionId: string
          updatedAt: string | null
        }
        Insert: {
          annualCost: number
          createdAt?: string
          deletedAt?: string | null
          description: string
          features?: string[] | null
          monthlyCost: number
          planName: string
          status: boolean
          subscriptionId: string
          updatedAt?: string | null
        }
        Update: {
          annualCost?: number
          createdAt?: string
          deletedAt?: string | null
          description?: string
          features?: string[] | null
          monthlyCost?: number
          planName?: string
          status?: boolean
          subscriptionId?: string
          updatedAt?: string | null
        }
        Relationships: []
      }
      SystemLog: {
        Row: {
          action: string
          createdAt: string
          deletedAt: string | null
          description: string
          ipAddress: string
          logId: string
          updatedAt: string | null
          userId: string
        }
        Insert: {
          action: string
          createdAt?: string
          deletedAt?: string | null
          description: string
          ipAddress: string
          logId: string
          updatedAt?: string | null
          userId: string
        }
        Update: {
          action?: string
          createdAt?: string
          deletedAt?: string | null
          description?: string
          ipAddress?: string
          logId?: string
          updatedAt?: string | null
          userId?: string
        }
        Relationships: [
          {
            foreignKeyName: 'SystemLog_userId_fkey'
            columns: ['userId']
            isOneToOne: false
            referencedRelation: 'User'
            referencedColumns: ['userId']
          }
        ]
      }
      User: {
        Row: {
          address: string | null
          agreeToTerms: boolean | null
          cardCvc: string | null
          cardHolderName: string | null
          cardNumber: string | null
          city: string | null
          companyName: string
          country: string | null
          createdAt: string
          dataStorageLocation: string | null
          deletedAt: string | null
          email: string
          firstName: string | null
          industry: string
          lastName: string | null
          numOfEmployees: string
          phone: string | null
          state: string | null
          status: boolean | null
          subscriptionId: string | null
          updatedAt: string
          userId: string
          validUpTo: string | null
        }
        Insert: {
          address?: string | null
          agreeToTerms?: boolean | null
          cardCvc?: string | null
          cardHolderName?: string | null
          cardNumber?: string | null
          city?: string | null
          companyName: string
          country?: string | null
          createdAt?: string
          dataStorageLocation?: string | null
          deletedAt?: string | null
          email: string
          firstName?: string | null
          industry: string
          lastName?: string | null
          numOfEmployees: string
          phone?: string | null
          state?: string | null
          status?: boolean | null
          subscriptionId?: string | null
          updatedAt: string
          userId: string
          validUpTo?: string | null
        }
        Update: {
          address?: string | null
          agreeToTerms?: boolean | null
          cardCvc?: string | null
          cardHolderName?: string | null
          cardNumber?: string | null
          city?: string | null
          companyName?: string
          country?: string | null
          createdAt?: string
          dataStorageLocation?: string | null
          deletedAt?: string | null
          email?: string
          firstName?: string | null
          industry?: string
          lastName?: string | null
          numOfEmployees?: string
          phone?: string | null
          state?: string | null
          status?: boolean | null
          subscriptionId?: string | null
          updatedAt?: string
          userId?: string
          validUpTo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'User_subscriptionId_fkey'
            columns: ['subscriptionId']
            isOneToOne: false
            referencedRelation: 'SubscriptionPlan'
            referencedColumns: ['subscriptionId']
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      CampaignType: 'Email' | 'Social_Media' | 'PPC' | 'SEO'
      DeviceType: 'Mobile' | 'Desktop' | 'Tablet'
      MediaType: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'AUDIO'
      VariantCategory: 'Test' | 'Production' | 'Archive'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, 'public'>]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema['Tables'] & PublicSchema['Views'])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'] &
        Database[PublicTableNameOrOptions['schema']]['Views'])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions['schema']]['Tables'] &
      Database[PublicTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema['Tables'] &
        PublicSchema['Views'])
    ? (PublicSchema['Tables'] &
        PublicSchema['Views'])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema['Tables']
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema['Tables']
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions['schema']]['Tables']
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema['Enums']
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions['schema']]['Enums']
    : never = never
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions['schema']]['Enums'][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema['Enums']
    ? PublicSchema['Enums'][PublicEnumNameOrOptions]
    : never
