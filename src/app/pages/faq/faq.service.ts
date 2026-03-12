import { FaqCategory, FaqItem } from './faq.types';

export class FaqService {
  private static instance: FaqService;
  private categories: FaqCategory[] = [];

  private constructor() {
    this.loadFaqData();
  }

  static getInstance(): FaqService {
    if (!FaqService.instance) {
      FaqService.instance = new FaqService();
    }
    return FaqService.instance;
  }

  private loadFaqData(): void {
    this.categories = [
      {
        id: 'orders',
        title: 'ORDERS, SHIPPING & RETURNS',
        items: [
          {
            id: 'place-order',
            question: 'HOW DO I PLACE AN ORDER?',
            answer: 'Browse items for sale, ensure you select the right measurement profile "Buy." After you tap buy, enter your contact information, select a payment option and your items will soon be on their way to you.',
            categoryId: 'orders'
          },
          {
            id: 'payment-options',
            question: 'WHAT PAYMENT OPTIONS DO YOU ACCEPT?',
            answer: 'We accept several methods of payments. If you purchase items in the United States, we accept American Express, Discover, JCB, MasterCard and Visa. Alternate methods of payment include PayPal.',
            categoryId: 'orders'
          },
          {
            id: 'sartorguide-ai',
            question: 'WHAT IS Sartorguide A.i AND HOW DO I USE IT?',
            answer: 'Sartor guide is an AI-powered body-scanning technology, assistant can be found on the Sartor fashion app.',
            categoryId: 'orders'
          },
          {
            id: 'local-currency',
            question: 'CAN I PAY IN MY LOCAL CURRENCY?',
            answer: `All fees are listed in US dollars, unless otherwise stated. We are not responsible for currency exchange rates, except as described below. If you are an international buyer, you may have the option to buy items in your local currency or US dollars. If you opt to pay in your local currency:
            <ul>
              <li>We'll automatically display your order total in your local currency on the checkout page. Your order total includes the foreign exchange rate as well as any applicable fees or costs.</li>
              <li>If you return a purchase that was purchased in your local currency, you will receive SARTOR Credit in the amount you paid in your local currency converted to USD.</li>
              <li>Offers can only be made in USD at this time. We may display approximate conversions to help you make the best offer.</li>
              <li>Selling is only available in USD at the time.</li>
              <li>Some payment methods may not be supported.</li>
            </ul>
            <p>Because foreign exchange rates fluctuate, the price you see for an item in your local currency on one day may be different from the price for that same item on another day. The foreign exchange rates we apply are updated daily. SARTOR takes no responsibility for the accuracy of any foreign exchange rate applied to your purchase or return.</p>`,
            categoryId: 'orders'
          },
          {
            id: 'purchase-issues',
            question: 'I\'M HAVING ISSUES PURCHASING. WHAT DO I DO?',
            answer: 'Occasionally our payments processor is unable to complete your purchase. This can be for a number of reasons, including an incorrect credit card number, insufficient funds or wrong zip code. Please review the card number you entered and the zip code first and if those are correct, we recommend contacting the card-issuing bank. If you\'re still having issues, please contact us for additional assistance.',
            categoryId: 'orders'
          },
          {
            id: 'dollar-charge',
            question: 'WHY IS THERE A $1 CHARGE ON MY CREDIT CARD STATEMENT?',
            answer: 'When you update payment or shipping information on your account, you may see a pending transaction of $1 appear on your credit card statement. This is a temporary authorization hold to verify your payment method that will be reversed automatically, typically within 5-7 business days.',
            categoryId: 'orders'
          },
          {
            id: 'cancel-order',
            question: 'CAN I CANCEL MY ORDER?',
            answer: `You may cancel your order within 3 hours of placing it or before it's confirmed by the brand - whichever comes first. If 3 hours have passed from when you placed the order and/or the Brand has confirmed the order, then the order cannot be canceled. If neither has occurred, simply tap the Cancel button on the Orders screen. another way is to reach out to the brand directly through an in-app communication tool to see if an agreement can be reached.
            <p>You have 30 days from you received your order to return the product. We would accept your return on these conditions:
            <ul>
              <li>Order doesn't come in the size on your account profile</li>
              <li>Order is defective upon order</li>
              <li>Wasn't what you expected based on the description, images, and videos.</li>
            </ul>`,
            categoryId: 'orders'
          },
          {
            id: 'items-real',
            question: 'HOW DO I KNOW IF THE ITEMS ARE REAL?',
            answer: 'We work hard to ensure all items sold on SARTOR are 100% authentic and offer an Assurance of Authenticity. If we determine items you purchase are inauthentic or they are not as described, we’ll notify you and offer a full refund.',
            categoryId: 'orders'
          },
          {
            id: 'accept-returns',
            question: 'DO YOU ACCEPT RETURNS?',
            answer: 'Yes, follow our return policy for more information.',
            categoryId: 'orders'
          },
          {
            id: 'make-return',
            question: 'HOW DO I MAKE A RETURN?',
            answer: `You have 3 days to request a return from the date you received the item(s). To initiate a return, tap "Request Return" in the SARTOR app when you receive your package or contact us here. Once we receive your return, the item(s) will be evaluated before your refund is made. Evaluation criteria include the following:
            <ul>
              <li>Item(s) must include the return label and packing slip provided by us—Please note: Returns will not be processed without a SARTOR return label and packing slip.</li>
              <li>Item(s) must be in the condition they were in when sent by us, including but not limited to: no damage, original tags, no creases as a result of try-on and/or wear, no sole wear or debris (for sneaker items), and all original packaging included.</li>
              <li>Item(s) must be shipped to us within 3 days from receiving your return label. The evaluation process may take up to 7 days from receipt of return request and we reserve the right to make the final decision on all return requests.</li>
              <li>Once we process your return, we will refund you for the amount you paid for the item(s), less the shipping costs to and from you, less any priority processing fee paid and any applicable taxes,your payment will be returned to to the card/account used in the transaction.</li>
            </ul>
            <p>Make sure to only include the item(s) to be returned in your shipping box. For more information, please view our Purchases and Returns.</p>`,
            categoryId: 'orders'
          },
          {
            id: 'never-received',
            question: 'I NEVER RECEIVED MY ORDER. WHAT DO I DO?',
            answer: `If you're using the app, check the Orders tab in your Profile to make sure your order was shipped. If it was, check the tracking number to see where the order is currently located. If it was delivered and you still have not received your order or if you placed your order through the website, please contact us.
            For security and privacy reasons, we ensure successful delivery to the shipping address provided at checkout. If your order is returned to us as undeliverable, your item(s) will be placed into SARTOR Storage under your account. Please see.`,
            categoryId: 'orders'
          },
          {
            id: 'shipping-cost',
            question: 'HOW MUCH DOES SHIPPING COST?',
            answer: 'Shipping rates depends on the seller\'s rates.',
            categoryId: 'orders'
          },
          {
            id: 'order-canceled',
            question: 'WHY WAS MY ORDER CANCELED?',
            answer: 'While SARTOR strongly discourages our sellers from canceling orders, there are some circumstances in which sellers are unable to complete orders. For sneaker orders and eligible apparel and accessories, SARTOR will make every effort to find a replacement in a timely manner, but if unsuccessful, your order will be canceled.',
            categoryId: 'orders'
          }
        ]
      },
      {
        id: 'selling',
        title: 'SELLING POLICY',
        items: [
          {
            id: 'selling-policy',
            question: 'SELLING POLICIES AND SELLER CODE OF CONDUCT',
            answer: `
            <h1 style="text-align: center; text-transform: uppercase; color: #e2502c; font-family: 'Times New Roman'; margin-bottom: 20px;">SELLING POLICIES AND SELLER CODE OF CONDUCT</h1>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">Selling Policies and Seller Code of Conduct</p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">All sellers are expected to adhere to the following policies when listing products on Sartor. Seller offenses and prohibited content can result in suspension of your Sartor account.</p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">Seller code of conduct</p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">This policy requires that sellers act fairly and honestly on Sartor to ensure a safe buying and selling experience. All sellers must:</p>
            <ul style="margin-left: 70px; margin-bottom: 20px;">
              <li>Provide accurate information to Sartor and our customers at all times</li>
              <li>Act fairly and not misuse Sartor's features or services</li>
              <li>Not attempt to damage or abuse another Seller, their listings or ratings</li>
              <li>Not attempt to influence customers' ratings, feedback, and reviews</li>
              <li>Not send unsolicited or inappropriate communications</li>
              <li>Not contact customers except through Buyer-Seller Messaging</li>
              <li>Not attempt to circumvent the Sartor sales process</li>
              <li>Not operate more than one Selling on Sartor account without permission by Sartor</li>
            </ul>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">Violating the Code of Conduct or any other Sartor policies may result in actions against your account, such as cancellation of listings, suspension or forfeiture of payments, and removal of selling privileges. More details about these policies are below.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Accurate Information</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">You must provide accurate information to Sartor and our customers, and update the information if it changes. For example, this means that you must use a business name that accurately identifies your business and list your products in the correct category.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Acting Fairly</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">You must act fairly and lawfully and may not misuse any service provided by Sartor. Examples of unfair activities include:</p>
            <ul style="margin-left: 70px; margin-bottom: 20px;">
              <li>Providing misleading or inappropriate information to Sartor or our customers, such as by creating multiple detail pages for the same product or posting offensive product images</li>
              <li>Manipulating sales rank (such as by accepting fake orders or orders that you have paid for) or making claims about sales rank in product titles or descriptions</li>
              <li>Attempting to increase the price of a product after an order is confirmed</li>
              <li>Artificially inflating web traffic (using bots or paying for clicks, for example)</li>
              <li>Attempting to damage another Seller, their listings or ratings</li>
              <li>Allowing other people to act on your behalf in a way that violates Sartor's policies or your agreement with Sartor</li>
            </ul>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Ratings, Feedback, and Reviews</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">You may not attempt to influence or inflate customers' ratings, feedback, and reviews. You may request feedback and reviews from your own customers in a neutral manner, but may not:</p>
            <ul style="margin-left: 70px; margin-bottom: 20px;">
              <li>Pay for or offer an incentive (such as coupons or free products) in exchange for providing or removing feedback or reviews</li>
              <li>Ask customers to write only positive reviews or ask them to remove or change a review</li>
              <li>Solicit reviews only from customers who had a positive experience</li>
              <li>Review your own products or a competitors' products</li>
            </ul>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Communications</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">You may not send unsolicited or inappropriate messages. All communications to customers must be sent through Buyer-Seller Messaging and be necessary for fulfilling the order or providing customer services. Marketing communications are prohibited.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Customer Information</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">If you receive customer information such as addresses or phone numbers to fulfill orders, you may use that information only to fulfill orders and must delete it after the order has been processed. You may not use customer information to contact customers (except through Buyer-Seller Messaging) or share it with any third-party.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Circumventing the Sales Process</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">You may not attempt to circumvent the Sartor sales process or divert Sartor customers to another website. This means that you may not provide links or messages that prompt users to visit any external website or complete a transaction elsewhere.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Multiple Selling on Sartor Accounts</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">You may not operate multiple Selling on Sartor accounts unless you have received permission from Sartor and have a legitimate business need for more than one account.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Cancellation, Return and Refund Guidelines</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">All Sellers must accept cancellations, returns, refunds and adjustments in accordance with the policies and any terms, conditions, and policies that appear on the Seller's Product Listing at the time of the applicable order.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Minimum Cancellation, Return, and Refund Policy</strong></p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Cancellation Process</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">A seller may cancel a transaction under the following circumstances:</p>
            <ul style="margin-left: 70px; margin-bottom: 20px;">
              <li>The buyer did not pay. (The seller may flag a buyer for a payment not received, chargeback, or canceled payment.)</li>
              <li>Both the buyer and seller agree to cancel the transaction before shipment, and the seller has issued the buyer a full refund.</li>
              <li>The seller has decided to refuse service to the buyer, and if the buyer has already paid, the seller has issued a full refund, including shipping.</li>
              <li>The buyer did not receive the item(s) ordered, even though the seller has provided proof of shipping, and the seller has issued a refund for the item. (Refunding shipping is optional, unless the buyer paid with Sartor Payments, in which case you'll need to refund in full.)</li>
              <li>If buyers provide evidence such at picture that the shoe is not made to their feet size then seller must 100% refund customers money</li>
              <li>The order meets one of the above criteria.</li>
              <li>The buyer has not yet received their item. (Received orders don't qualify for cancellation.)</li>
              <li>The seller refunds the buyer in full, except as described above.</li>
              <li>The cancellation meets all of Sartor's policies.</li>
            </ul>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Refund Process</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">If a customer contacts us with respect to your Product, we may issue refunds as a service to you in accordance with our usual business practices. For each refund that we issue, you will grant us a credit in an amount equal to your portion of the Sales Revenue for the applicable Transactions. If a customer contacts you with respect to your Product and seeks a refund or other adjustment, you will refer such customer to Sartor, and you authorize Sartor to, on your behalf, determine and calculate the amount of all refunds and adjustments (including any taxes or other charges) or other amounts to be paid by you to such customers. All payments to customers in connection with your Transactions will be routed through Sartor or its designated Affiliate. Sartor or its designated Affiliate will provide the refund payments to the applicable customer (which may be in the same payment form originally used to purchase your Product). Sartor may deduct all amounts refunded from the Sales Revenue prior to transmission to you or otherwise seek reimbursement from you for all refunds. All returned item comes to our warehouse first then we will communicate with you the seller if we should restock and or send it to you or sell to our boutique partners for at least twenty percent off or price it can be sold at. When the shoe is sold sartor reserve the right to hold five percent of sales and the rest is deposited to the sellers account.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Customer Claims and Disputes</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">If we inform you that we have received a claim, chargeback or other dispute concerning one of your Transactions, you will deliver any reasonable information we request to confirm you fulfilled the Transaction in accordance with the Subscribe with Sartor Program Agreement. If you fail to comply with the prior sentence, or failed to comply with the Subscribe with Sartor Program Agreement, or if the claim chargeback, or dispute is not caused by (i) our failure to make your Order Information available as it was received by us or (ii) credit card fraud as described in the Payments Guidelines, then you will promptly reimburse us for the amount of the customer purchase (including the Purchase Price and any taxes ) and all associated credit card association, bank or other payment processing, re-presentment and penalty fees associated with the original purchase and any chargeback or refund, in each case to the extent paid or payable by us or our Affiliates.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Reserve Account</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">We may require that you establish a separate reserve account to secure the performance of your obligations, in an amount determined by us in our sole discretion. Without limiting the foregoing, we may require a reserve account if you have a high rate of chargebacks, refunds, or other indicia of performance problems related to your use of the Subscribe with Sartor Program. Any reserves will be subject to the terms with respect to Transaction Processing Services.</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Fee</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">Sartor take 10 percent commission on all sales and service charge</p>
            
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 10px;"><strong>Refund policy for brands</strong></p>
            <p style="text-indent: 50px; text-align: justify; letter-spacing: 1px; margin-bottom: 15px;">If a customer contacts us with respect to your Product, we may issue refunds as a service to you in accordance with our usual business practices. If a customer contacts you with respect to your Product and seeks a refund or other adjustment, you will refer such customer to Sartor, and you authorize Sartor to, on your behalf, determine and calculate the amount of all refunds and adjustments (including any taxes or other charges) or other amounts to be paid by you to such customers. All payments to customers in connection with your Transactions will be routed through Sartor or its designated Affiliate.</p>
            `,
            categoryId: 'selling'
          }
        ]
      },
      {
        id: 'privacy',
        title: 'PRIVACY POLICY',
        items: [
          {
            id: 'privacy-policy',
            question: 'PRIVACY POLICY',
            answer: `
            <h1 style="font-weight: normal; font-size: 24px; letter-spacing: 4px; text-transform: uppercase; color: #e2502c; margin-bottom: 20px;">PRIVACY POLICY</h1>
            
            <p style="margin-bottom: 15px;"><strong>This Privacy Policy is effective from July 1, 2020. You can view the prior Privacy Policy <a href="https://www.sartor.io/privacy-old" style="color: #e2502c; text-decoration: underline;">here</a>.</strong></p>
            
            <p style="margin-bottom: 15px;">Effective July 1, 2020</p>
            
            <p style="margin-bottom: 15px;">1661, Inc. d/b/a SARTOR ("SARTOR", "we," "us," "our") provides this Privacy Policy to inform you about our collection, use and disclosure of information when individuals ("you") visit <a href="https://www.sartor.io/" style="color: #e2502c;">www.sartor.io</a> and our mobile applications ("Apps") and any other properties that link to this policy (together, the "Service"). This Privacy Policy may be updated from time to time. If we make any changes, we will post the new Privacy Policy here. You are advised to consult this policy regularly for any changes.</p>
            
            <p style="margin-bottom: 15px;">As used in this policy, the terms "using" and "processing" information include using cookies on a computer, subjecting the information to statistical or other analysis and using or handling information in any way, including, but not limited to collecting, storing, evaluating, modifying, deleting, combining, disclosing and transferring information within our organization or among our affiliates.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">INFORMATION COLLECTION</h2>
            
            <p style="margin-bottom: 15px;">In the course of using the Service, we may ask you for certain information that can be used to contact or identify you, including, but not limited to, your name, email address, phone number and credit card number and other billing information ("Personal Information").</p>
            
            <p style="margin-bottom: 15px;">We collect Personal Information in connection with your registration with the Service and use of the Service. If you decide to register, you must provide a username and you can choose what other information you provide as part of your profile. Other users may see your username on the Service.</p>
            
            <p style="margin-bottom: 15px;">During the registration process or in connection with listing an item for sale through the Service, you may also link your SARTOR account with certain third-party social networking sites ("SNS"), including, but not limited to, Instagram and Twitter. If you decide to link your SNS account with your SARTOR account, we will obtain certain information you have provided to the SNS (such as the name you provided the SNS, profile picture, email address and other information you make publicly available via the applicable SNS) from the account you have with such SNS and import that information to your SARTOR account ("Account"); the information we obtain may depend on the privacy settings you have with the SNS. The information an SNS has about you is obtained by the SNS independent of the Service. Other services, including the SNS, follow different rules regarding the use or disclosure of the information you submit to them. We encourage you to read the privacy policies or statements of the other services you use.</p>
            
            <p style="margin-bottom: 15px;">Our Apps may collect information about the precise location of your mobile device if you enable location services and grant permission. We may also use your IP address to derive your device's general location.</p>
            
            <p style="margin-bottom: 15px;">When you use the Service, whether as a registered user of SARTOR or as a non-registered user (each, a "SARTOR User"), our servers automatically record certain technical information from your browser and device, which may include information such as your computer's IP address, your mobile device identifier, your browser type and version, the webpage you were visiting before you came to the Site, parts of the Service that you use, the time spent on those areas, information you search for on the Site or Apps, access times and dates, and other statistics. We (or our third-party partners) may use cookies or similar technologies to collect such information for advertising, for monitoring and analysis, to personalize your experience on the Service, and for other purposes. See the "Digital Advertising and Analytics" section of this Privacy Policy to learn more about the use of this information and the choices available to you.</p>
            
            <p style="margin-bottom: 15px;">We may combine the information we receive from you with information (including Personal Information) we obtain from other sources. We may aggregate your information with information collected from other SARTOR Users to provide you with a better experience, to improve the quality and value of the Service, and to analyze and understand how the Service is used.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">INFORMATION USE</h2>
            
            <p style="margin-bottom: 15px;">We may use the information we collect for the following purposes:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>To provide the Service, complete your transactions, and respond to your inquiries;</li>
              <li>To contact you with SARTOR newsletters, email updates, marketing or promotional materials and other information that may be of interest to you;</li>
              <li>To maintain, operate, monitor, customize, improve, and analyze use of the Service;</li>
              <li>To comply with law enforcement and maintain the security of the Service; or</li>
              <li>As otherwise disclosed at the time of collection or use.</li>
            </ul>
            
            <p style="margin-bottom: 15px;">If you decide at any time that you no longer wish to receive marketing communications from us, please click "Unsubscribe" at the bottom of any marketing email you receive from us (no login required).</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">INFORMATION SHARING</h2>
            
            <p style="margin-bottom: 15px;">We may share your information with third parties as described in this section.</p>
            
            <p style="margin-bottom: 15px;"><strong>Profile Information.</strong> As noted above, when you create a profile on the Service, other registered users may be able to see the information that you include in your profile. You should exercise care in deciding what information to provide.</p>
            
            <p style="margin-bottom: 15px;"><strong>Affiliates.</strong> We may share information with our affiliates, including Flight Club New York LLC, which will handle the information under their own respective privacy policies. Where required by law, we will give you a choice about this sharing.</p>
            
            <p style="margin-bottom: 15px;"><strong>Service Providers.</strong> We may employ third-party companies and individuals to facilitate the Service, to provide the Service on our behalf, to perform Service-related functions (for example, payment processing services, maintenance services, database management, marketing, security and fraud purposes, web or advertising analytics, and improvement of the Service's features) or to assist us in analyzing how the Service is used.</p>
            
            <p style="margin-bottom: 15px;"><strong>Compliance with Laws and Law Enforcement.</strong> We cooperate with government and law enforcement officials and private parties to enforce and comply with applicable laws and regulations. We will disclose any information about you to government or law enforcement officials or private parties as we, in our sole discretion, believe necessary or appropriate to respond to claims and legal process (including but not limited to subpoenas), to protect the property and rights of SARTOR or a third party, to protect the safety of the public or any person, or to prevent or stop activity we may consider to be, or to pose a risk of being, any illegal, harmful, unethical or legally actionable activity.</p>
            
            <p style="margin-bottom: 15px;"><strong>Business Transfers.</strong> We may sell, transfer or otherwise share some or all of our assets, including your information, in connection with a potential or actual merger, acquisition, reorganization or sale of some or all of our assets or in the event of bankruptcy.</p>
            
            <p style="margin-bottom: 15px;"><strong>With Consent.</strong> We may share your information with your consent or as otherwise disclosed at the time of data collection or sharing.</p>
            
            <p style="margin-bottom: 15px;"><strong>Aggregated and Deidentified Information.</strong> We may share aggregated or deidentified information without limitation. This includes sharing the types of technical information that we collect as described above (including information that identifies a device), to the extent permitted by law.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">DIGITAL ADVERTISING AND ANALYTICS</h2>
            
            <p style="margin-bottom: 15px;">We may partner with ad networks and other ad serving providers ("Advertising Providers") that serve ads on behalf of us and others on non-affiliated platforms. Some of those ads may be personalized, meaning that they are intended to be relevant to you based on information Advertising Providers collect about your use of the Service and other sites or apps over time, including information about relationships among different browsers and devices. This type of advertising is known as interest-based advertising.</p>
            
            <p style="margin-bottom: 15px;">You can visit <a href="http://www.aboutads.info/" style="color: #e2502c;">www.aboutads.info</a> or <a href="http://www.networkadvertising.org/managing/opt_out.asp" style="color: #e2502c;">www.networkadvertising.org/managing/opt_out.asp</a> to learn more about interest-based advertising and how to opt-out of this advertising on your browser by companies participating in industry self-regulatory programs.</p>
            
            <p style="margin-bottom: 15px;">To learn more about interest-based advertising in mobile apps and to opt out of this type of advertising by companies that participate in the Digital Advertising Alliance's AppChoices tool, please download the version of AppChoices for your device, available at the links below:</p>
            
            <p style="margin-bottom: 15px;"><a href="https://apps.apple.com/us/app/appchoices/id894822870" style="color: #e2502c;">DAA AppChoices iOS</a></p>
            <p style="margin-bottom: 15px;"><a href="https://play.google.com/store/apps/details?id=com.DAA.appchoices" style="color: #e2502c;">DAA AppChoices Android</a></p>
            <p style="margin-bottom: 15px;"><a href="http://www.amazon.com/Digital-Advertising-Alliance-AppChoices/dp/B00SVQ4FMO" style="color: #e2502c;">DAA AppChoices Amazon</a></p>
            
            <p style="margin-bottom: 15px;">Note that choosing to opt out will not stop advertising from appearing in your browser. It may make the ads you see less relevant to your interests. Advertising Providers may continue to collect data for other purposes, including analytics and other operational purposes.</p>
            
            <p style="margin-bottom: 15px;">If you delete your cookies, reset your device advertising identifier, or use a different browser or mobile device, you will need to renew your opt-out choice. You may also be able to limit data collection for advertising purposes using tools available on your device. Additionally, your browser may offer tools to limit the use of cookies or to delete cookies; however, if you use these tools, the Service may not function as intended. We may also work with third parties that collect data about your use of the Service and other sites or apps over time for non-advertising purposes. We use Google Analytics and other third-party services to improve the performance of the Service and for analytics and marketing purposes. For more information about how Google Analytics collects and uses data when you use the Service, visit <a href="https://www.google.com/policies/privacy/partners/" style="color: #e2502c;">https://www.google.com/policies/privacy/partners/</a>, and to opt out of Google Analytics, visit <a href="https://tools.google.com/dlpage/gaoptout/" style="color: #e2502c;">https://tools.google.com/dlpage/gaoptout/</a>.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">CHANGING OR DELETING YOUR INFORMATION</h2>
            
            <p style="margin-bottom: 15px;">If you have registered with the Service, you may review, update, correct or delete the information in your profile through your profile page. If you would like us to delete your record in our system, please contact us at <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a> with a request that we delete your Personal Information from our database. We will use commercially reasonable efforts to honor your request. We may retain an archived copy of your records as required by law or for legitimate business purposes.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">SECURITY</h2>
            
            <p style="margin-bottom: 15px;">We use appropriate security measures to protect against the loss, misuse or alteration of your Personal Information. To make sure your Internet browser is using the latest security features, you may want to download the most recent version of it, which should have full SSL (Secure Socket Layer) support.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">EU-U.S. AND SWISS-U.S. PRIVACY SHIELD</h2>
            
            <p style="margin-bottom: 15px;">We comply with the EU-U.S. Privacy Shield Framework and the Swiss-U.S. Privacy Shield Framework, as applicable (collectively, the "Privacy Shield Framework") as set forth by the U.S. Department of Commerce regarding the collection, use and retention of personal information transferred from European Economic Area ("EEA") member countries and/or Switzerland, as applicable, to the United States. We have certified to the Department of Commerce that we adhere to the Privacy Shield Principles of notice, choice, accountability for onward transfer, security, data integrity and purpose limitation, access, recourse, enforcement and liability. If there is any conflict between the policies in this Privacy Policy and the Privacy Shield Principles, the Privacy Shield Principles will govern. To learn more about the Privacy Shield program and to view our certification page, please visit <a href="https://www.privacyshield.gov/" style="color: #e2502c;">https://www.privacyshield.gov</a>. The Federal Trade Commission has jurisdiction over our compliance with the Privacy Shield Framework. We are accountable for information that we receive under the Privacy Shield Framework and subsequently transfer to a third party. We may transfer information provided by SARTOR Users to third parties described above in this Privacy Policy. We are responsible under the Privacy Shield Principles if third parties to whom we transfer information to process this information on our behalf do so in a manner inconsistent with the Privacy Shield Principles. In cases of onward transfer to third parties of personal data of EEA or Swiss individuals received pursuant to the EU-U.S. Privacy Shield or the Swiss-U.S. Privacy Shield, respectively, we are potentially responsible. We may also be required to disclose information in response to lawful requests by public authorities, including to meet national security or law enforcement requirements.</p>
            
            <p style="margin-bottom: 15px;">EEA and Swiss individuals have the right to access the personal data (as that term is defined in the Privacy Shield Framework) that we maintain about you, and you may be able to correct or amend that information if it is inaccurate or has been processed in violation of the Privacy Shield Principles, to the extent allowed by law. To exercise this right, please email <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a>.</p>
            
            <p style="margin-bottom: 15px;">In compliance with the Privacy Shield Principles, we commit to resolve complaints about our collection or use of your personal information. EEA and Swiss individuals with inquiries or complaints regarding our Privacy Shield policy should first contact us at <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a>. For any complaints that cannot be resolved with us directly, we commit to cooperate with EEA data protection authorities and the Swiss Federal Data Protection and Information Commissioner, as applicable, and comply with the advice given by EEA data protection authorities and/or the Swiss Federal Data Protection and Information Commissioner with regard to data transferred from the EEA and Switzerland, as applicable. A binding arbitration option may also be made available to you in order to address Privacy Shield complaints not resolved by any other means.</p>
            
            <p style="margin-bottom: 15px;">Retention of personal information of EEA individuals will be handled in accordance with our data retention policy. Where we process personal data of EEA individuals as a data controller, such individuals: (i) may have the right to request access to and rectification or erasure of personal information by emailing <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a>; (ii) may restrict the processing of personal information, object to processing, and/or exercise the right of data portability; and (iii) may have certain rights to withdraw consent without affecting the lawfulness of processing and the right to lodge a complaint with a supervisory authority. For any requests or information regarding the rights set out above, please contact us by emailing us at <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a>.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">LINKS TO OTHER SITES</h2>
            
            <p style="margin-bottom: 15px;">The Service may contain links to other websites and apps. If you click on a third-party link, you will be directed to that third party's website or app. The fact that we link to a website or app is not an endorsement, authorization or representation of our affiliation with that third party, nor is it an endorsement of their privacy or information security policies or practices. We do not exercise control over third-party websites or apps. These other websites and apps may place their own cookies or other files on your computer, collect data, or solicit information from you. Other sites follow different rules regarding the use or disclosure of the information you submit to them. We encourage you to read the privacy policies or statements of the other websites you visit.</p>
            
            <p style="margin-bottom: 15px;">The Service may also include integrated social media tools or "plug-ins," such as social networking tools offered by third parties. If you use these tools to share Personal Information or you otherwise interact with these features on the Service, those companies may collect information about you and may use and share such information in accordance with your account settings, including by sharing such information with us and the general public. Your interactions with third-party companies and your use of their features are governed by the privacy policies of the companies that provide those features. We encourage you to carefully read the privacy policies of any accounts you create and use on third-party websites or apps.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">OUR POLICY TOWARDS CHILDREN</h2>
            
            <p style="margin-bottom: 15px;">The Service is not directed to children under the age of 16. We do not knowingly collect Personal Information from children under 16. If a parent or guardian becomes aware that his or her child has provided us with Personal Information, he or she should <a href="https://SARTOR.io/hc/en-us/requests/new" style="color: #e2502c;">contact us here</a>. If we become aware that a child under 16 has provided us with Personal Information, we will delete such information from our files.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">NEVADA PRIVACY RIGHTS</h2>
            
            <p style="margin-bottom: 15px;">Under Nevada law, Nevada residents may submit a request directing us not to make certain sales of personal information we maintain about them, if we engage in such sales in the future. To exercise this right, please contact us by email at <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a>.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">CALIFORNIA PRIVACY RIGHTS</h2>
            
            <p style="margin-bottom: 15px;">This section contains disclosures required by the California Consumer Privacy Act ("CCPA") and applies only to "personal information" that is subject to the CCPA. Consumers with disabilities may access this notice by contacting <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a> for an alternative format of this notice.</p>
            
            <p style="margin-bottom: 15px;"><strong>Personal Information We Collect and Disclose for a Business Purpose.</strong> We collect the categories of personal information about California consumers identified below.</p>
            
            <p style="margin-bottom: 15px;">A. Personal and online identifiers (such as first and last name, email address, or unique online identifiers);</p>
            <p style="margin-bottom: 15px;">B. Categories of information described in Section 1798.80(e) of the California Civil Code (such as phone number, bank account number, credit card number, or debit card number);</p>
            <p style="margin-bottom: 15px;">C. Characteristics of protected classifications under California or federal law (such as age);</p>
            <p style="margin-bottom: 15px;">D. Commercial or transactions information (such as records of personal property or products or services purchased, obtained or considered);</p>
            <p style="margin-bottom: 15px;">E. Internet or other electronic network activity information (such as browsing history, search history, interactions with a website, email, application, or advertisement);</p>
            <p style="margin-bottom: 15px;">F. Geolocation information; and</p>
            <p style="margin-bottom: 15px;">G. Inferences drawn from the above information about your predicted characteristics and preferences.</p>
            
            <p style="margin-bottom: 15px;">In the past 12 months, we have disclosed all of the categories of California consumers' personal information described above to third parties for business or commercial purposes, as described in more detail below under "Recipients of California Personal Information".</p>
            
            <p style="margin-bottom: 15px;"><strong>Categories of Sources.</strong> We collect the personal information described above under "Personal Information We Collect and Disclose for a Business Purpose" in categories A, B, E, F, and G from the following sources:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Consumers, including through activity on our website and mobile application;</li>
              <li>Service providers; and</li>
              <li>Affiliates not under the SARTOR brand.</li>
            </ul>
            
            <p style="margin-bottom: 15px;">We collect the personal information described above under "Personal Information We Collect and Disclose for a Business Purpose" in categories C and D from the following source:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Consumers, including through activity on our website and mobile application;</li>
            </ul>
            
            <p style="margin-bottom: 15px;"><strong>Why We Collect, Use, and Share California Information.</strong> We use and disclose the personal information we collect for one or more of our commercial and business purposes, as further described in this Privacy Policy. These commercial and business purposes include, without limitation:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Our commercial purposes, which include:
                <ul style="margin-left: 40px;">
                  <li>Facilitating transactions on SARTOR;</li>
                  <li>Fulfilling transactions made on SARTOR; and</li>
                  <li>Marketing and advertising for SARTOR.</li>
                </ul>
              </li>
              <li>Our business purposes as identified in the CCPA, which include:
                <ul style="margin-left: 40px;">
                  <li>Auditing related to our interactions with you;</li>
                  <li>Legal compliance;</li>
                  <li>Detecting and protecting against security incidents, fraud, and illegal activity;</li>
                  <li>Debugging to identify and repair errors that impair existing intended functionality;</li>
                  <li>For the performance of services on our behalf, such as the provision of customer service, the processing or fulfillment of orders and transactions, the verification of customer information, the processing of payments, the provision of advertising, marketing or analytic services, and the provision of other similar services on our behalf;</li>
                  <li>Internal research for technological improvement;</li>
                  <li>Activities to maintain and improve our services;</li>
                  <li>Short-term, transient uses; and</li>
                  <li>Other operational purposes.</li>
                </ul>
              </li>
            </ul>
            
            <p style="margin-bottom: 15px;">We may also use and disclose the personal information we collect to respond to law enforcement requests and as required by applicable law, court order, or governmental regulations.</p>
            
            <p style="margin-bottom: 15px;"><strong>Recipients of California Personal Information.</strong> We do not sell the personal information we collect to third parties.</p>
            
            <p style="margin-bottom: 15px;">We disclose the categories of personal information described above to the categories of third parties listed below for business purposes:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Service providers;</li>
              <li>Affiliates not under the SARTOR brand; and</li>
              <li>Government entities.</li>
            </ul>
            
            <p style="margin-bottom: 15px;"><strong>Your Rights Regarding Personal Information.</strong> California residents have certain rights with respect to the personal information collected by businesses. If you are a California resident, you may exercise the following rights regarding your personal information, subject to certain exceptions and limitations:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>The <strong>right to know</strong> the categories and specific pieces of personal information we collect, use, disclose, and sell about you, the categories of sources from which we collected your personal information, our purposes for collecting or selling your personal information, the categories of your personal information that we have either sold or disclosed for a business purpose, and the categories of third parties with which we have shared personal information.</li>
              <li>The <strong>right to request that we delete the personal information</strong> we have collected from you or maintain about you.</li>
              <li>The <strong>right not to receive discriminatory treatment</strong> for the exercise of the privacy rights conferred by the CCPA.</li>
            </ul>
            
            <p style="margin-bottom: 15px;">To exercise any of the above rights, please contact us by email at <a href="mailto:CCPA@sartor.io" style="color: #e2502c;">CCPA@sartor.io</a> with an explanation of the rights you wish to exercise and submit the required verifying information, as further described below.</p>
            
            <p style="margin-bottom: 15px;">You may also exercise your right to request that we delete the personal information we have collected from you or maintain about you by sending a letter to us by mail that explains you would like to exercise this right and that includes your name. You can send this letter to us at the following address: SARTOR, Attn: SARTOR CCPA, 3433 W Exposition Pl, Los Angeles, CA 90018.</p>
            
            <p style="margin-bottom: 15px;">In certain circumstances permitted by the CCPA or because of a conflict with applicable law, we may deny all or part of a request to exercise the above rights, in which case we will notify you of such denial and the reasons for such denial.</p>
            
            <p style="margin-bottom: 15px;"><strong>Verification Process and Required Information.</strong> At a minimum, we will ask you for your name, email address, and telephone number. Note that we may need to request additional information from you to verify your identity or process your request, although you will not be required to create an account with us to submit a request or have it fulfilled. We will use the personal information you provide us in connection with your exercise of the above rights only to review and comply with your request.</p>
            
            <p style="margin-bottom: 15px;"><strong>Authorized Agent.</strong> You may designate an authorized agent to make a CCPA request on your behalf by designating such agent in writing or through a power of attorney. Before we accept a CCPA request from an agent, we will require the agent to provide us with proof that you have authorized the agent to make the CCPA request on your behalf, and we may need you to verify your identity directly with us.</p>
            
            <p style="margin-bottom: 15px;"><strong>Minors' Right to Opt In.</strong> We do not sell the personal information of minors under 16 years of age.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">CONTACT US</h2>
            
            <p style="margin-bottom: 15px;">If you have any questions, comments, or concerns about this Privacy Policy, please contact us at <a href="mailto:privacy@sartor.io" style="color: #e2502c;">privacy@sartor.io</a>.</p>
            `,
            categoryId: 'privacy'
          }
        ]
      },
      {
        id: 'sartorguide',
        title: 'SartorGuide PRIVACY POLICY',
        items: [
          {
            id: 'sartorguide-policy',
            question: 'SartorGuide POLICY',
            answer: `
            <h2 style="color: #e2502c; margin-bottom: 15px;">Sartorguide respects your privacy and strives to keep it protected as described in herein. The term "user" will be used throughout this document to describe a person who has agreed to our policies by using our services. The term "approved third party" will be be used throughout this document to describe a company who has contracted with SartorGuide AI for the purpose of obtaining user approved personal data. Users of this service will approve third parties at their own discretion.</h2>
            
            <p style="margin-bottom: 15px;">We provide a body measurement service by collecting data and information to be used in our proprietary body measurement technology. The purpose of this privacy policy is to outline the information we collect, how it is collected and used, as well as protections to those who access our services, download our app, or interact with us.Please be very careful to read and understand our privacy policy to understand how data is collected and used. If you do not agree with the following policies, it is your decision to not use our services.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Applicability</h2>
            <p style="margin-bottom: 15px;">This Privacy Policy applies to all Sartorguide technologies, software, APIs, and services that a user or approved third party may interact with.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Information We Collect</h2>
            <p style="margin-bottom: 15px;">We collect personal information from users through our services. The purpose of this collection is to provide a service to benefit our users. We may collect personal data to be stored, processed, or analyzed for use in calculating body measurement data and other reasons outlined in this document.Examples of information we collect would be email addresses, images of users, user heights, user weights, user preferences, and user credit card or purchase information. Examples also include information regarding a user's device such as hardware model, gyroscope, or accelerometer data.By using this service, users agree to not provide information of offensive or lewd context including pornographic material. We reserve the right to refuse service to any user who violates this policy.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Use of Information</h2>
            <p style="margin-bottom: 15px;">We do not share user information with unapproved third parties except as described in this document. We will use the term "average" to describe users data grouped with other users of our services for the purpose of creating a calculated average. The term "average" could also be used to describe aggregate data.We have relationships with approved third party partners for the benefit of both the users and Sartorguide. Users can agree at their discretion to share specific individual body measurement information with our approved partners. This is not required of our service as the third parties are offered for the benefit to the users of our services.Any information shared with a third party not specified to the user would be on the basis of averages of users of our services. No individual data will be shared to unspecified third parties including photographs of users. The only type of data that would be shared with non specified third parties would be that of averages of users body measurements, or averages of relationships between body measurements and height or weight. This aggregate information cannot be used to identify specific users. By using our services, you agree to the sharing of this information as described in this privacy policy.User approved third party services may have access to the following data during the contract period:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>User height</li>
              <li>User weight</li>
              <li>User gender</li>
              <li>User photographs</li>
              <li>User body measurements</li>
            </ul>
            
            <p style="margin-bottom: 15px;">No method of data transmission over the internet is 100% secure, therefore we cannot guarantee the absolute security of a user's personal information.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Use of Information in Machine Learning and Algorithms</h2>
            <p style="margin-bottom: 15px;">The machine learning models and algorithms created by Sartorguide will continue to develop and improve over time. As a contribution to these improvements, users of this service who agree to share data for machine learning may or may not be subject to an aggregate collection of de-identificaion data. This data could include photographs or personal information to be used in the development of machine learning models, and including but not limited to neural networks and algorithms. The development of these technologies benefit our users and approved third parties by improving the services we offer.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Children's Privacy Protection</h2>
            <p style="margin-bottom: 15px;">Our app is not intended to be used for children under 13 years of age. We do not knowingly collect personal data or information from children under the age of 13. If you are under the age of 13, please do not provide any information through our services.All users of our service must be the age of 18 years or older. We ask that parents or guardians please help us protect the privacy of your children by following our policies.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">California Privacy Policy</h2>
            <p style="margin-bottom: 15px;">California law permits California residents who are users of our Services to request information regarding our disclosure of personal information to third parties for the third parties direct marketing purposes. For any requests such as these please (a) send an email to <a href="mailto:contact@sartor.io" style="color: #e2502c;">contact@sartor.io</a> or (b) write us directly at: Sartor.Io 911 Washington Ave Ste 500, St. Louis, MO 63101</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Changes to the Privacy Policy</h2>
            <p style="margin-bottom: 15px;">This privacy policy may be updated periodically. You will be notified of any updates via email, and the changes will go into effect 7 days after email notification. Your continued use of our services is deemed an acceptance of these changes. If you do not agree with any changes to the policy, you must cease use with our services.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Terms and Conditions</h2>
            <p style="margin-bottom: 15px;">Thank you for utilizing the services we have to offer. The term "user" will be used throughout this document to describe a person who has agreed to our policies by using our services. The term "approved third party" will be be used throughout this document to describe a company who has contracted with Sartorguide for the purpose of sharing user approved personal data. Users of this service will approve approve third parties at their own discretion.By accepting the terms and conditions and agreeing to our privacy policy you are acknowledging that you are of legal age. The service may be used on a subscription basis, or used by additional conditions or guidelines provided by this document in the future.By accepting these terms and policies you represent that the payments made by the use of credit cards or other payment services are made within your legal rights.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Prohibited Use</h2>
            <p style="margin-bottom: 15px;">By using our services you, the user, agree to not modify, publish, or reverse engineer the services provided by Sartorguide . The content provided by Sartorguide is not for resale. You may not use the trademarks owned by Sartorguide.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Termination of Services</h2>
            <p style="margin-bottom: 15px;">Sartorguide reserves the right to terminate any user for any reason at any time, without notice.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Governing Law</h2>
            <p style="margin-bottom: 15px;">Sartorguide is controlled and operated within the USA. If this service is accessed outside of the USA you are responsible for following your local laws. You agree that you will not access the services provided by Sartorguide that are restricted in your local areas.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Severability</h2>
            <p style="margin-bottom: 15px;">Should one or more of the provisions in these terms become voided or unenforceable the remaining provisions shall not cease to be effective.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Links to Other Third Parties or Services</h2>
            <p style="margin-bottom: 15px;">There may be links to third party services provided to the users. If such links are provided and followed, Sartorguide does absolves any responsibility of information given to third party services and the protection of such data on those specific third party services. We have the full right and discretion of any group or service we partner with. As mentioned in the privacy policy, such links are optional and not required by the user. The aggregate data that may be shared with third parties would be the individual information not able to be reasonably individually identified.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Changes to the Terms and Conditions</h2>
            <p style="margin-bottom: 15px;">These Terms and Conditions may be updated periodically. You will be notified of any updates via email, and the changes will go into effect 7 days after email notification. Your continued use of our services is deemed an acceptance of these changes. If you do not agree with any changes to the Terms and Conditions, you must cease use with our services.</p>
            
            <h2 style="color: #e2502c; margin: 20px 0 10px;">Contact Us</h2>
            <p style="margin-bottom: 15px;">Email: <a href="mailto:contact@sartor.io" style="color: #e2502c;">contact@sartor.io</a><br>Sartorguide 911 Washington Ave Ste 500, St. Louis, MO 63101</p>
            `,
            categoryId: 'sartorguide'
          }
        ]
      },
      {
        id: 'copyright',
        title: 'COPYRIGHT',
        items: [
          {
            id: 'copyright-policy',
            question: 'COPYRIGHT AND INTELLECTUAL PROPERTY POLICY',
            answer: `
            <h1 style="font-weight: normal; font-size: 24px; letter-spacing: 4px; text-transform: uppercase; color: #e2502c; margin-bottom: 20px;">COPYRIGHT AND INTELLECTUAL PROPERTY POLICY</h1>
            
            <p style="margin-bottom: 15px;">1661, Inc. ("SARTOR") respects the intellectual property rights of others and expects its users to do the same. It is SARTOR's policy, in appropriate circumstances and at its discretion, to disable and/or terminate the accounts of users who repeatedly infringe or are repeatedly charged with infringing the copyrights or other intellectual property rights of others.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">NOTIFICATION OF COPYRIGHT INFRINGEMENT</h2>
            
            <p style="margin-bottom: 15px;">In accordance with the Digital Millennium Copyright Act of 1998, the text of which may be found on the U.S. Copyright Office website, SARTOR will respond expeditiously to claims of copyright infringement committed using the SARTOR website accessible at <a href="https://www.sartor.io/" style="color: #e2502c;">www.sartor.io</a> ("Site"), our mobile applications, and any other properties that link to these Terms of Use (collectively, the "Service") that are reported to SARTOR's Designated Copyright Agent identified below.</p>
            
            <p style="margin-bottom: 15px;">If you are a copyright owner, or are authorized to act on behalf of one, or authorized to act under any exclusive right under copyright, please report alleged copyright infringements taking place on or through the Service by providing SARTOR's Designated Copyright Agent (specified below) a DMCA Notice of Alleged Infringement ("Notice") containing the following information:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Your full legal name and your electronic or physical signature.</li>
              <li>Identify the copyrighted work that you claim has been infringed, or, if multiple copyrighted works are covered by this Notice, you may provide a representative list of the copyrighted works that you claim have been infringed.</li>
              <li>Identify the material that you claim is infringing (or to be the subject of infringing activity) and that is to be removed or access to which is to be disabled, and information reasonably sufficient to permit us to locate the material, including at a minimum, if applicable, the URL of the link shown on the Site where such material may be found.</li>
              <li>Provide your mailing address, telephone number, and, if available, email address.</li>
              <li>Include both of the following statements in the body of the Notice: "I hereby state that I have a good faith belief that the disputed use of the copyrighted material is not authorized by the copyright owner, its agent, or the law (e.g., as a fair use)." "I hereby state that the information in this Notice is accurate and, under penalty of perjury, that I am the owner, or authorized to act on behalf of the owner, of the copyright or of an exclusive right under the copyright that is allegedly infringed."</li>
            </ul>
            
            <p style="margin-bottom: 15px;">Deliver this Notice, with all items completed, to SARTOR's Designated Copyright Agent - Copyright Agent c/o SARTOR 3433 W Exposition Pl, Los Angeles, CA 90018, <a href="mailto:legal@sartor.io" style="color: #e2502c;">legal@sartor.io</a> Upon receipt of the Notice, SARTOR will take whatever action, in its sole discretion, it deems appropriate, including removal of the challenged material from the Service.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">NOTIFICATION OF TRADEMARK INFRINGEMENT</h2>
            
            <p style="margin-bottom: 15px;">If you believe that your trademark ("Mark") is being used on the Service by a user in a way that constitutes trademark infringement, please provide SARTOR Designated Copyright Agent (specified above) a notice containing the following information:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Your full legal name and your electronic or physical signature.</li>
              <li>Information reasonably sufficient to permit SARTOR to contact you or your authorized agent, including a name, mailing address, telephone number and, if available, an email address.</li>
              <li>Identification of the Mark(s) alleged to have been infringed, including (i) for registered Marks, a copy of each relevant federal trademark registration certificate or (ii) for common law or other Marks, evidence sufficient to establish your claimed rights in the Mark, including the nature of your use of the Mark, and the time period and geographic area in which the Mark has been used by you.</li>
              <li>Information reasonably sufficient to permit SARTOR to identify the use being challenged.</li>
              <li>Include both of the following statements in the body of the notice: "I hereby state that I have not authorized the challenged use, and I have a good-faith belief that the challenged use is not authorized by law." "I hereby state under penalty of perjury that all of the information in the notification is accurate and that I am the owner of the Mark, or authorized to act on behalf of the owner of the Mark."</li>
            </ul>
            
            <p style="margin-bottom: 15px;">Upon receipt of notice as described above, SARTOR will seek to confirm the existence of the Mark on the Service, notify the registered user who posted the content including the Mark, and take whatever action, in its sole discretion, it deems appropriate, including temporary or permanent removal of the Mark from the Service.</p>
            
            <h2 style="font-weight: normal; font-size: 16px; letter-spacing: 2.3px; text-transform: uppercase; color: #e2502c; margin: 25px 0 15px;">NOTIFICATION OF OTHER INTELLECTUAL PROPERTY ("IP") INFRINGEMENT:</h2>
            
            <p style="margin-bottom: 15px;">If you believe that some other IP right of yours is being infringed by a user, please provide SARTOR's Designated Copyright Agent (specified above) a notice containing the following information:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Your full legal name and your electronic or physical signature.</li>
              <li>Information reasonably sufficient to permit SARTOR to contact you or your authorized agent, including a name, mailing address, telephone number and, if available, an email address.</li>
              <li>Identification of the IP alleged to have been infringed, including (i) a complete description or explanation of the nature of the IP, (ii) evidence that you own the IP in the relevant jurisdiction, including copies of relevant patents, registrations, certifications or other documentary evidence of your ownership, and (iii) a showing sufficient for SARTOR to determine without unreasonable effort that the IP has been infringed.</li>
              <li>Information reasonably sufficient to permit SARTOR to identify the use being challenged.</li>
              <li>Include both of the following statements in the body of the notice: "I hereby state that I have not authorized the challenged use, and I have a good- faith belief that the challenged use is not authorized by law." "I hereby state under penalty of perjury that all of the information in the notification is accurate and that I am the owner of the IP, or authorized to act on behalf of the owner of the IP."</li>
            </ul>
            
            <p style="margin-bottom: 15px;">Upon receipt of notice as described above, SARTOR will seek to confirm the existence of the IP on the Service, notify the user who posted the content including the IP, and take whatever action, in its sole discretion, it deems appropriate, including temporary or permanent removal of the IP from the Service.</p>
            
            <p style="margin-bottom: 15px;">Counter notification, as permitted by applicable law and, in particular, the Digital Millennium Copyright Act, may be sent to SARTOR Designated Copyright Agent. All counter notifications must include:</p>
            
            <ul style="margin-left: 40px; margin-bottom: 20px;">
              <li>Your physical or electronic signature;</li>
              <li>An identification of the material that has been removed or to which access has been disabled and the location at which the material appeared before it was removed or access disabled;</li>
              <li>Adequate information by which we can contact you (including your name, postal address, telephone number, and, if available, email address);</li>
              <li>A statement under penalty of perjury by you that you have a good faith belief that the material identified above was removed or disabled as a result of a mistake or misidentification of the material to be removed or disabled; and</li>
              <li>A statement that you will consent to the jurisdiction of the federal district court for the judicial district in which your address is located (or if you reside outside the United States for any judicial district in which the Site may be found) and that you will accept service from the person (or an agent of that person) who provided the Site with the complaint at issue.</li>
            </ul>
            
            <p style="margin-bottom: 15px;">It is our policy in appropriate circumstances to disable and/or terminate the accounts of users who are repeat infringers.</p>
            
            <p style="margin-bottom: 15px;">If you have any questions regarding our legal policies, please <a href="https://sartor.io/hc/en-us/requests/new" style="color: #e2502c;">contact us here</a>.</p>
            `,
            categoryId: 'copyright'
          }
        ]
      }
    ];
  }

  getCategories(): FaqCategory[] {
    return this.categories;
  }

  getCategoryById(id: string): FaqCategory | undefined {
    return this.categories.find(c => c.id === id);
  }

  getFaqItemById(id: string): FaqItem | undefined {
    for (const category of this.categories) {
      const item = category.items.find(i => i.id === id);
      if (item) return item;
    }
    return undefined;
  }
}